# Area: Platforms

Memory here applies only when touched files or task scope match this area.

## MC-AREA-20261021-00000501 — A platform page is parsed defensively

Status: active
Scope: area:platforms
Entry-Type: decision
Subject: MC-SUBJ-20261021-8c94f54c
Facet: behavior
Evidence:
- repo:src/lib/search/kuwo.ts
- repo:src/lib/playlists/index.ts

Decision:
Guard array fields with `Array.isArray`; skip malformed rows rather than failing the page. End pagination when a page adds nothing new.

Reason:
A malformed row used to blank the page; these endpoints give no total and some ignore `page`.

## MC-AREA-20261021-00000502 — QQ external playlists fall back to Dissinfo

Status: active
Scope: area:platforms
Entry-Type: decision
Subject: MC-SUBJ-20261021-8c94f54c
Facet: compatibility
Evidence:
- repo:src/lib/playlists/tx.ts

Decision:
Keep the plaza endpoint for plaza lists. When an external list returns a non-zero subcode or songs without songmid, fall back to `uniform_get_Dissinfo`.

Reason:
Such lists used the old endpoint's incomplete tracks, so every song failed while the bar still claimed to be playing.

## MC-AREA-20261021-00000503 — Migu falls back to its legacy search

Status: active
Scope: area:platforms
Entry-Type: decision
Subject: MC-SUBJ-20261021-8c94f54c
Facet: data-model
Evidence:
- repo:src/lib/search/mg.ts

Decision:
Try the signed jadeite search first, then fall back to the legacy `search_all.do`. Accept a response as a result page only when `code === "000000"` **and** `songResultData.resultList` holds at least one non-empty group. Normalize MRC word timestamps to line-relative offsets.

Reason:
The jadeite endpoint can return 403 while the legacy one still returns songs; MRC uses absolute word starts. A success code alone is not proof of songs: jadeite answered `000000` with only `lyricResultData` and no `songResultData`, which the old parser accepted and rendered as an empty list while the fallback never ran.

Also: keep `lyricSong` and `bestShow` at `0` in jadeite's `searchSwitch`. With either on, jadeite returns lyrics instead of songs. Pinned by `scripts/check-search-upstream.mjs`.

## MC-AREA-20261215-00000506 — NetEase song search uses signed `cloudsearch/pc`

Status: active
Scope: area:platforms
Entry-Type: decision
Subject: MC-SUBJ-20261021-8c94f54c
Facet: compatibility
Evidence:
- repo:src/lib/search/wy.ts

Decision:
Song search posts a signed eapi call to `/api/cloudsearch/pc` with `type: 1` and `total: true` on every page. Do not route song search through `/api/search/song/list/page` on the `/eapi/batch` gateway.

Reason:
NetEase stopped serving search results on that path: the gateway answers HTTP 200 with `{"code":400,"message":"搜索结果空，请稍后重试"}` and no `data`, so NetEase search returned nothing while song detail, hot search, playlists and charts stayed healthy. `cloudsearch/pc` was never affected — the album and playlist searches already used it. Keeping `total: true` on later pages also removes the reason the store had to special-case a missing total.

Check the response body, not just the HTTP status, when a NetEase feature reports nothing: this failure was invisible at the transport layer.

## MC-AREA-20261021-00000504 — Recognition uses NetEase sliding three-second windows

Status: active
Scope: area:platforms
Entry-Type: decision
Subject: MC-SUBJ-20261021-8c94f54c
Facet: performance
Evidence:
- repo:src/lib/recognition/neteaseProvider.ts

Decision:
Generate `shazam_v2` fingerprints from overlapping three-second 8 kHz windows; stop at the first candidate. NetEase is the only provider.

Reason:
The endpoint accepts the short fingerprint protocol, and a sliding window lets the match sit anywhere in the capture.

## MC-DNU-20261021-00000505 — Adding a second recognition provider or scraping comments via scripts

Status: active
Scope: area:platforms
Subject: MC-SUBJ-20261021-8c94f54c
Facet: architecture
Evidence:
- repo:src/lib/comments/index.ts

Rejected:
Reintroducing a ShazamIO adapter or comparison workflow, or reading song comments through source scripts. Comments use each platform's public API; a second recognizer added weight without improving results.
