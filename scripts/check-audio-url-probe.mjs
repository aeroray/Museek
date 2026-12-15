// Pins the source-race probe against dead URLs.
//
// Symptom: clicking a search result played nothing and the toast said
// "无法播放，请换其他音源" (invalidAudio). Root cause was in `audioUrlProbe`:
// when the probe requests themselves failed (DNS error, TCP failure, HTTP 5xx),
// `fetchContentLength` returned `null` and `looksLikeRealAudio` treated `null`
// as "couldn't tell, assume it is audio". Some installed scripts return a
// proxy/forwarding URL instantly without contacting anything upstream, so those
// dead links passed the probe first and won `SourceRunner.raceMusicUrlWave`
// before any real source answered.
//
// The probe runs against `globalThis.fetch` because outside Tauri `httpFetch`
// routes through the Vite dev proxy's `/__proxy?target=` URL. We stub `fetch`
// to emulate each server response shape; no network is involved.
//
//   node scripts/check-audio-url-probe.mjs
import { createTsLoader } from "./lib/load-ts.mjs"

const load = createTsLoader({ external: ["crypto", "buffer"] })

let failures = 0
const check = (name, cond, extra = "") => {
  if (cond) console.log(`  ok   ${name}`)
  else {
    console.log(`  FAIL ${name}${extra ? "  " + extra : ""}`)
    failures++
  }
}

const SONG = {
  id: "wy_3372567216",
  name: "认真的雪 (Cover 薛之谦)",
  singer: "洪勇勇",
  source: "wy",
  interval: "4:17",
  meta: {
    songId: "3372567216",
    qualitys: [
      { type: "128k", size: "3.92 MB" },
      { type: "320k", size: "9.81 MB" },
    ],
    _qualitys: {
      "128k": { size: "3.92 MB" },
      "320k": { size: "9.81 MB" },
    },
  },
}

const UA_HEADER = "user-agent"
let seen = []
let scenario = null

// Maps each request to a response shape. `httpFetch` in plain Node prefixes the
// real URL with `/__proxy?target=`; unwrap it to get the URL under test.
function targetOf(input) {
  const s = String(input)
  return s.startsWith("/__proxy?target=") ? decodeURIComponent(s.split("target=")[1]) : s
}

globalThis.fetch = async (input, init = {}) => {
  const url = targetOf(input)
  const method = (init.method || "GET").toUpperCase()
  const headers = {}
  if (init.headers && typeof init.headers.forEach === "function") init.headers.forEach((v, k) => (headers[k] = v))
  seen.push({ url, method, range: headers.range })
  return scenario({ url, method, headers })
}

function jsonResponse(status, headers, bytes = new Uint8Array(0)) {
  return new Response(bytes, { status, headers })
}

// The probe caches results by URL for 5 minutes, so every case needs its own
// address or a later case would read an earlier one's verdict.
let caseNo = 0
const fresh = () => `https://cdn.example.test/case-${++caseNo}.mp3`
const { looksLikeRealAudio } = await load("src/lib/audioUrlProbe.ts")

console.log("probe rejects URLs whose health cannot be confirmed")
{
  // Case 1: DNS failure — both requests throw. This is `幻音音源`'s forwarding
  // URL (sayqz host failed to resolve at the time of the report).
  const url = fresh()
  seen = []
  scenario = () => {
    throw new TypeError("fetch failed")
  }
  const ok = await looksLikeRealAudio(url, SONG, "320k")
  check("DNS failure is not accepted as audio", ok === false, String(ok))
  check("probe tried more than once before deciding", seen.length >= 2, String(seen.length))

  // Case 2: HTTP 522 with an empty body — `忆音音源` returned a URL whose host
  // answered 522 Origin Connection Time-out for both HEAD and GET.
  const url2 = fresh()
  scenario = () => jsonResponse(522, { "content-type": "" })
  check("empty 522 gateway answer is not accepted", (await looksLikeRealAudio(url2, SONG, "320k")) === false)

  // Regression guards for shapes the probe already rejected before this fix:
  // an error status carrying a rejectable Content-Type still fails. Kept here
  // so a later simplification of the error-status check cannot drop them.
  const url3 = fresh()
  scenario = () => jsonResponse(503, { "content-type": "text/html" }, new TextEncoder().encode("<html>upstream down</html>"))
  check("503 HTML error page is not accepted", (await looksLikeRealAudio(url3, SONG, "320k")) === false)

  const url4 = fresh()
  scenario = () => jsonResponse(403, { "content-type": "application/json" }, new TextEncoder().encode('{"code":403,"msg":"未授权客户端"}'))
  check("403 JSON error page is not accepted", (await looksLikeRealAudio(url4, SONG, "320k")) === false)

  const url5 = fresh()
  scenario = () => jsonResponse(429, { "content-type": "text/plain" }, new TextEncoder().encode("slow down"))
  check("429 rate limit is not accepted", (await looksLikeRealAudio(url5, SONG, "320k")) === false)
}

console.log("\nprobe still accepts healthy audio")
{
  // Healthy CDN: HEAD 200 audio/mpeg with the real content length (~9.81 MB for 320k).
  const url = fresh()
  seen = []
  scenario = ({ method }) => {
    if (method === "HEAD") return jsonResponse(200, { "content-type": "audio/mpeg", "content-length": "10284974" })
    return jsonResponse(200, { "content-type": "audio/mpeg" })
  }
  check("healthy HEAD 200 audio/mpeg is accepted", (await looksLikeRealAudio(url, SONG, "320k")) === true)

  // Some CDNs answer HEAD 405; the Range probe settles it: 206 with a full total.
  const url2 = fresh()
  seen = []
  scenario = ({ method }) => {
    if (method === "HEAD") return jsonResponse(405, { "content-type": "text/plain" })
    return jsonResponse(206, {
      "content-type": "audio/mpeg",
      "content-range": "bytes 0-63/10284974",
      "content-length": "64",
    }, new Uint8Array([0x49, 0x44, 0x33, 0x04]))
  }
  check("HEAD refused, Range 206 audio is accepted", (await looksLikeRealAudio(url2, SONG, "320k")) === true)

  // Chunked audio: no Content-Length and no Content-Range. The host answered
  // successfully, so the probe may stay inconclusive instead of rejecting.
  const url3 = fresh()
  scenario = ({ method }) => {
    if (method === "HEAD") return jsonResponse(200, { "content-type": "audio/mpeg" })
    return jsonResponse(200, { "content-type": "audio/mpeg" })
  }
  check("reachable chunked audio without length stays accepted", (await looksLikeRealAudio(url3, SONG, "320k")) === true)

  // HEAD proved the host alive; a flaky Range request afterwards must not
  // discard a URL that HEAD said is audio.
  const url4 = fresh()
  scenario = ({ method }) => {
    if (method === "HEAD") return jsonResponse(200, { "content-type": "audio/mpeg" })
    throw new TypeError("fetch failed")
  }
  check("HEAD-verified audio survives a failed Range follow-up", (await looksLikeRealAudio(url4, SONG, "320k")) === true)
}

console.log("\nprobe still catches trial clips and bad bodies")
{
  // A 200 HTML body masquerading as a play URL (past fail-open defect).
  const url = fresh()
  scenario = ({ method }) => {
    if (method === "HEAD") return jsonResponse(200, { "content-type": "text/html" })
    return jsonResponse(200, { "content-type": "text/html" }, new TextEncoder().encode("<!doctype html><html>blocked</html>"))
  }
  check("200 HTML error page is rejected", (await looksLikeRealAudio(url, SONG, "320k")) === false)

  // Size is far below the advertised 320k file: treat as a short trial notice.
  const url2 = fresh()
  scenario = ({ method }) => {
    if (method === "HEAD") return jsonResponse(200, { "content-type": "audio/mpeg", "content-length": "400000" })
    return jsonResponse(200, { "content-type": "audio/mpeg" })
  }
  check("short trial clip is rejected against advertised size", (await looksLikeRealAudio(url2, SONG, "320k")) === false)
}

console.log("")
if (failures) {
  console.log(`FAILED: ${failures} case(s)`)
  process.exit(1)
}
console.log("Audio URL probe checks passed.")
