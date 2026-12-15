// Pins the two upstream search breaks fixed in 3.14.x.
//
// Both looked like "search returns nothing" to the user but had different
// causes, so each block names the response shape it guards against.
//
// Nothing here touches the network: `httpFetch` falls back to the environment's
// `fetch` outside Tauri, so a stub on `globalThis.fetch` sees the exact request
// the app would build (including the eapi signature) and answers it.
//
//   node scripts/check-search-upstream.mjs
import { createTsLoader } from "./lib/load-ts.mjs"

// js-md5 branches on `typeof process === 'object'` and takes a require('crypto')
// fast path under Node; inside the Tauri webview that branch is never taken. Keep
// the build whole and let the real Node builtins supply it, so the eapi signature
// under test is produced by the same code path the app uses on the web.
const load = createTsLoader({
  external: ["crypto", "buffer"],
  banner: 'import { createRequire as __cr } from "node:module"; const require = __cr(import.meta.url);',
})

const callTarget = (url) => decodeURIComponent(String(url).split("target=")[1] ?? "")

let failures = 0
const check = (name, cond, extra = "") => {
  if (cond) console.log(`  ok   ${name}`)
  else {
    console.log(`  FAIL ${name}${extra ? "  " + extra : ""}`)
    failures++
  }
}

// Records every outgoing request and replies with whatever the case supplies.
function installFetch(handler) {
  const seen = []
  globalThis.fetch = async (url, init = {}) => {
    const target = callTarget(url)
    const headers = {}
    if (init.headers && typeof init.headers.forEach === "function") {
      init.headers.forEach((v, k) => (headers[k] = v))
    }
    const call = { target, method: init.method ?? "GET", body: init.body ?? null, headers }
    seen.push(call)
    const payload = await handler(call)
    return {
      ok: payload.status === undefined ? true : payload.status >= 200 && payload.status < 300,
      status: payload.status ?? 200,
      json: async () => payload.json,
      text: async () => JSON.stringify(payload.json),
    }
  }
  return seen
}

const wySong = (id, name = `song-${id}`) => ({
  id,
  name,
  dt: 182000,
  ar: [{ name: "周杰伦" }],
  al: { id: 1, name: "Album", picUrl: "https://p1.music.126.net/x.jpg" },
  privilege: { maxBrLevel: "lossless", maxbr: 999000 },
  sq: { size: 20971520 },
  h: { size: 10485760 },
  l: { size: 4194304 },
})

const { searchWangyi } = await load("src/lib/search/wy.ts")
const { searchMigu } = await load("src/lib/search/mg.ts")

console.log("NetEase song search uses the live endpoint, not the dead one")
{
  const seen = installFetch(() => ({
    json: { code: 200, result: { songs: [wySong(5257138, "屋顶")], songCount: 273 } },
  }))
  const result = await searchWangyi("周杰伦", 1, 30)
  const call = seen[0] ?? {}

  // The old call was `/eapi/batch`, which now answers
  // {"code":400,"message":"搜索结果空，请稍后重试"} and no `data`, so every search
  // came back empty. Anything still pointed at the batch gateway is wrong.
  check("does not go through the dead /eapi/batch gateway", !call.target.includes("/eapi/batch"), call.target ?? "no request")
  check("targets cloudsearch/pc", call.target === "http://interface.music.163.com/eapi/cloudsearch/pc", call.target)
  check("posts a signed params body", call.method === "POST" && String(call.body).startsWith("params="), call.method)
  check("returns the rows the endpoint gave", result.list.length === 1, String(result.list.length))
  check("normalizes into a playable wy id", result.list[0]?.id === "wy_5257138", result.list[0]?.id)
}

console.log("\nNetEase pagination keeps offset and total on every page")
{
  const seen = installFetch(() => ({
    json: { code: 200, result: { songs: [wySong(2)], songCount: 273 } },
  }))
  const page2 = await searchWangyi("周杰伦", 2, 30)
  const body = String(seen[0]?.body ?? "")
  const params = body.replace(/^params=/, "")

  // The body is AES-encrypted hex, so assert on the request instead of the payload:
  // page 2 must be a real offset and must not drop `total`, otherwise the store
  // stops infinite scroll early.
  check("page 2 sends a distinct, signed request", params.length > 0 && params === params.toUpperCase())
  check("page 2 reports a real total", page2.total === 273, String(page2.total))
  check("page 2 knows how many pages remain", page2.allPage === 10, String(page2.allPage))
  check("page 2 keeps the page number", page2.page === 2, String(page2.page))
}

console.log("\nNetEase surfaces a refused search instead of an empty page")
{
  // This is the exact body the gateway returns today for the dead endpoint.
  installFetch(() => ({ json: { code: 400, message: "搜索结果空，请稍后重试", data: null } }))
  let message = ""
  try {
    await searchWangyi("周杰伦", 1, 30)
    message = "resolved"
  } catch (err) {
    message = String(err?.message ?? err)
  }
  // Previously `data.code !== 200` threw a bare "bad response"; keeping a thrown
  // error matters more than its wording: it reaches the inline error line.
  check("a non-200 payload throws rather than resolving empty", message !== "resolved", message)
}

console.log("\nMigu asks jadeite for songs, not lyric results")
{
  const seen = installFetch(() => ({
    json: {
      code: "000000",
      songResultData: {
        totalCount: "213",
        resultList: [[{ id: "1140505222", songId: "1140505222", copyrightId: "60054965", name: "圣诞星", singers: [{ name: "周杰伦" }], duration: 182, newRateFormats: [{ formatType: "PQ", asize: "2925089" }] }]],
      },
    },
  }))
  const result = await searchMigu("周杰伦", 1, 30)
  const target = seen[0]?.target ?? ""
  const searchSwitch = decodeURIComponent(target.split("searchSwitch=")[1]?.split("&")[0] ?? "{}")
  let parsed = {}
  try {
    parsed = JSON.parse(searchSwitch)
  } catch {}

  // With lyricSong/bestShow on, jadeite answers {"code":"000000","lyricResultData":{...}}
  // and no songResultData, so the parser produced an empty list on every query.
  check("jadeite request keeps lyricSong off", parsed.lyricSong === 0, JSON.stringify(parsed))
  check("jadeite request keeps bestShow off", parsed.bestShow === 0, JSON.stringify(parsed))
  check("jadeite request still asks for songs", parsed.song === 1, JSON.stringify(parsed))
  check("migu rows parse", result.list.length === 1, String(result.list.length))
  check("migu normalizes the song id", result.list[0]?.id === "mg_1140505222", result.list[0]?.id)
}

console.log("\nMigu falls back to the legacy endpoint when jadeite returns no songs")
{
  // Exactly what jadeite sent while the bug was live: a success code with only
  // lyric data. It must not be accepted as a result page.
  const seen = installFetch((call) => {
    if (call.target.includes("jadeite.migu.cn")) {
      return { json: { code: "000000", resultNum: 80, lyricResultData: { totalCount: "80", result: [{ name: "圣诞星" }] } } }
    }
    return {
      json: {
        code: "000000",
        info: "成功",
        songResultData: {
          totalCount: "289",
          resultList: [[{ id: "1140505222", copyrightId: "60054965", name: "圣诞星", singers: [{ name: "周杰伦" }], duration: 182, newRateFormats: [{ formatType: "PQ", asize: "2925089" }] }]],
        },
      },
    }
  })
  const result = await searchMigu("周杰伦", 1, 30)

  check("a lyric-only jadeite answer is not accepted", seen.some((c) => c.target.includes("search_all.do")), `calls=${seen.length}`)
  check("the legacy page supplies the rows", result.list.length === 1, String(result.list.length))
  check("the legacy total is kept", result.total === 289, String(result.total))
}

console.log("\nMigu rejects a success code with no rows on both paths")
{
  installFetch(() => ({ json: { code: "000000", songResultData: { totalCount: "0", resultList: [] } } }))
  let message = ""
  try {
    await searchMigu("周杰伦", 1, 30)
    message = "resolved"
  } catch (err) {
    message = String(err?.message ?? err)
  }
  // An empty page that both endpoints report as successful is a failure the user
  // should see, not a silently blank list.
  check("empty everywhere surfaces as an error", message !== "resolved", message)
}

console.log("")
if (failures) {
  console.log(`FAILED: ${failures} case(s)`)
  process.exit(1)
}
console.log("Search upstream checks passed.")
