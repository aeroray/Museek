import { httpFetch as tauriFetch } from "@/lib/http"
import { eapi } from "@/lib/platforms/wy/eapi"
import type { MusicInfo, MusicQuality, Quality, SearchResult } from "@/types/music"
import { indexQualitySizes } from "@/lib/quality"
import { formatDuration, remoteId } from "@/lib/utils"

// Ported from lx-music-desktop: src/renderer/utils/musicSdk/wy/musicSearch.js
// NetEase Cloud Music. Uses the "eapi" request signing (AES-128-ECB + MD5),
// ported inline from wy/utils/crypto.js + wy/utils/index.js.
//
// This used to search through `/api/search/song/list/page` on the `/eapi/batch`
// gateway. In 2026 NetEase stopped serving search results there: the gateway
// still answers HTTP 200, but with `{"code":400,"message":"搜索结果空，请稍后重试"}`
// and no `data`. That is why NetEase search returned nothing at all while every
// other NetEase feature kept working. Song search now goes through
// `/api/cloudsearch/pc` (type 1), the same endpoint the album and playlist
// searches in this codebase already used — it was never affected.

interface WySingerRaw {
  name?: string
}

interface WyAlbumRaw {
  id?: number | string
  name?: string
  picUrl?: string
  pic_str?: string
}

interface WyBrItemRaw {
  size?: number
}

interface WyPrivilegeRaw {
  maxBrLevel?: string
  maxbr?: number
}

interface WySimpleSongRaw {
  id?: number | string
  name?: string
  dt?: number
  ar?: WySingerRaw[]
  al?: WyAlbumRaw
  privilege?: WyPrivilegeRaw
  hr?: WyBrItemRaw
  sq?: WyBrItemRaw
  h?: WyBrItemRaw
  l?: WyBrItemRaw
}

interface WyCloudSearchResponse {
  code?: number
  result?: {
    songs?: WySimpleSongRaw[]
    songCount?: number
  }
}

const EAPI_BASE = "http://interface.music.163.com/eapi"

const WY_HEADERS = {
  "Content-Type": "application/x-www-form-urlencoded",
  "User-Agent":
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/60.0.3112.90 Safari/537.36",
  origin: "https://music.163.com",
}

/**
 * POST one signed `/eapi/*` call. `path` is the `/api/*` path the signature
 * covers; the request URL is the same path with `/api` swapped for `/eapi`.
 */
async function postEapi(
  path: string,
  payload: Record<string, unknown>
): Promise<Record<string, unknown>> {
  const url = `${EAPI_BASE}${path.replace(/^\/api/, "")}`
  const res = await tauriFetch(url, {
    method: "POST",
    headers: WY_HEADERS,
    body: new URLSearchParams(eapi(path, payload)).toString(),
  })
  if (!res.ok) throw new Error(`NetEase ${path} failed: ${res.status}`)
  return (await res.json()) as Record<string, unknown>
}

// Mirrors common/utils/common.ts sizeFormate
function sizeFormate(size: number): string {
  if (!size) return "0 B"
  const units = ["B", "KB", "MB", "GB", "TB"]
  const number = Math.floor(Math.log(size) / Math.log(1024))
  return `${(size / Math.pow(1024, Math.floor(number))).toFixed(2)} ${units[number]}`
}

function formatSingers(singers: WySingerRaw[] | undefined): string {
  if (!Array.isArray(singers)) return ""
  return singers
    .map((s) => s.name)
    .filter(Boolean)
    .join("、")
}

const QUALITY_ORDER: Quality[] = ["flac24bit", "flac", "320k", "128k"]

function normalizeWySong(item: WySimpleSongRaw): MusicInfo {
  const qualitys: MusicQuality[] = []
  const privilege = item.privilege ?? {}

  if (privilege.maxBrLevel === "hires") {
    qualitys.push({ type: "flac24bit", size: item.hr ? sizeFormate(item.hr.size ?? 0) : null })
  }
  // Fall-through cascade mirrors the reference switch on maxbr.
  const maxbr = privilege.maxbr ?? 0
  if (maxbr >= 999000) {
    qualitys.push({ type: "flac", size: item.sq ? sizeFormate(item.sq.size ?? 0) : null })
  }
  if (maxbr >= 320000) {
    qualitys.push({ type: "320k", size: item.h ? sizeFormate(item.h.size ?? 0) : null })
  }
  if (maxbr >= 128000) {
    qualitys.push({ type: "128k", size: item.l ? sizeFormate(item.l.size ?? 0) : null })
  }
  if (qualitys.length === 0) qualitys.push({ type: "128k", size: null })

  // De-dupe + order ascending (128k first), matching reference types.reverse().
  const byType = new Map<Quality, MusicQuality>()
  for (const q of qualitys) if (!byType.has(q.type)) byType.set(q.type, q)
  const ordered = QUALITY_ORDER.filter((t) => byType.has(t))
    .map((t) => byType.get(t)!)
    .reverse()

  const _qualitys = indexQualitySizes(ordered)

  const songId = remoteId(item.id)

  return {
    id: `wy_${songId}`,
    name: item.name ?? "",
    singer: formatSingers(item.ar),
    source: "wy",
    interval: formatDuration((item.dt ?? 0) / 1000),
    albumName: item.al?.name ?? "",
    meta: {
      songId,
      albumId: item.al?.id != null ? String(item.al.id) : "",
      picUrl:
        item.al?.picUrl ||
        (item.al?.pic_str
          ? `https://p2.music.126.net/${item.al.pic_str}.jpg`
          : null),
      qualitys: ordered,
      _qualitys,
    },
  }
}

function handleSongs(songs: WySimpleSongRaw[] | undefined): MusicInfo[] {
  if (!Array.isArray(songs)) return []
  const list: MusicInfo[] = []
  for (const song of songs) {
    // A hit without an id cannot be played or de-duped; skip it rather than
    // emitting a row that fails on click.
    if (song.id == null) continue
    list.push(normalizeWySong(song))
  }
  return list
}

export async function searchWangyi(
  query: string,
  page = 1,
  limit = 30
): Promise<SearchResult> {
  // `total: true` on every page: cloudsearch then reports `songCount` each time,
  // so later pages keep a real total instead of dropping it. The old endpoint
  // only reported it on page 1, which the store had to work around.
  const raw = await postEapi("/api/cloudsearch/pc", {
    s: query,
    type: 1,
    offset: limit * (page - 1),
    limit,
    total: true,
  })

  const data = raw as unknown as WyCloudSearchResponse
  if (!data || data.code !== 200) {
    const message = (raw as { message?: string }).message
    throw new Error(message ? `NetEase search failed: ${message}` : "NetEase search failed: bad response")
  }

  const list = handleSongs(data.result?.songs)
  const total = data.result?.songCount ?? 0

  return {
    list,
    total,
    page,
    allPage: Math.ceil(total / limit),
    limit,
  }
}

interface WySongDetailResponse {
  code?: number
  songs?: WySimpleSongRaw[]
}

/** Full song object (cover URL is often missing from search hits). */
export async function fetchWySongDetail(
  id: string
): Promise<MusicInfo | null> {
  if (!id) return null
  try {
    const raw = await postEapi("/api/v3/song/detail", {
      c: JSON.stringify([{ id }]),
    })
    const data = raw as unknown as WySongDetailResponse
    const song = data.songs?.[0]
    if (!song || data.code !== 200) return null
    return normalizeWySong(song)
  } catch {
    return null
  }
}
