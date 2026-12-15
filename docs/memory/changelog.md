# Memory Changelog

Entries are newest first.

## 2026-12-15

- Fixed upstream search breakage on two platforms and pinned both. NetEase moved song search off `/api/search/song/list/page`: the `/eapi/batch` gateway now answers HTTP 200 with `{"code":400,"message":"搜索结果空，请稍后重试"}` and no `data`, so NetEase search silently returned nothing. `src/lib/search/wy.ts` now uses the signed `/api/cloudsearch/pc` endpoint with `type: 1` and `total: true` on every page. Migu's jadeite search returned `code: "000000"` with `lyricResultData` and no `songResultData` because the request asked for `lyricSong`/`bestShow`; both are now `0`, and a response without song rows is no longer accepted as a result page so the legacy fallback runs.

- Extended `scripts/lib/load-ts.mjs` with optional `external` and `banner` options. Its default `platform: "neutral"` build fails on `js-md5`, which pulls in `require("crypto")` when it thinks it is on Node; a real `require` banner lets a check exercise the same eapi signature the app builds. All 42 checks and `pnpm build` pass.

- Fixed "cannot play from search results" (toast "无法播放，请换其他音源", `player.err.invalidAudio`). Ran the user's 35 installed scripts in a Node harness against a live song: `幻音音源` returns a proxy URL in ~80 ms without calling upstream, and that host no longer resolves (ENOTFOUND); `忆音音源` returns one that answers 522. `audioUrlProbe.ts`'s `fetchContentLength` returned `null` on a thrown probe or empty 5xx, and `looksLikeRealAudio` treats `null` as audio, so the dead link won `raceMusicUrlWave` and real CDNs responding ~250 ms later never got a turn. The probe now rejects a URL whose host it could not confirm (DNS/connection failure, or non-2xx Range GET without a successful HEAD), while still accepting reachable chunked audio and HEAD-verified hosts. Verified by re-running the race: three queued search songs now resolve to working `126.net` MP3 links, including a VIP-restricted track the built-in URL API refuses. Pinned by `scripts/check-audio-url-probe.mjs` (fails on the old code, 12 cases). 43/43 checks and `pnpm build` pass.

- Corrected the earlier note in this session: NetEase's built-in URL API only serves some search hits (7/30 for "周杰伦", 2/30 for "Taylor Swift"); Migu exposes no public play URL. That is expected, not the defect. The defect was the fail-open probe, which also explains `listenLog` entries cut after ~1–5 s (the play resolved to a dead URL and errored out).

## 2026-11-02

- Added a `playback` decision: the queue list uses the shared `ScrollArea`, and Clear is a drawer-header action, not a footer under the opening pointer. Pinned by `scripts/check-queue-ui.mjs`.

## 2026-11-02

- Added a `ui-system` decision recording that `default`, `destructive` and `secondary` border their own top edge: on a half-pixel y the hover transition re-resolved the antialiased row and the top of dialog buttons flickered. Pinned by `scripts/check-button-edge-flicker.mjs`.

- Added a `ui-system` decision recording why native scrollbars must be hidden from the app's own stylesheet, not by Radix's runtime `<style>`: the Tauri CSP nonce voids `'unsafe-inline'`, so the packaged app drops Radix's rule. Pinned by `scripts/check-scrollbar-gutter.mjs`.

## 2026-10-21

- Removed five `docs/release-notes-v3.11.*.md` files. Every bullet was word-for-word duplicated in `src/lib/whatsNew/entries.ts` (34/34 verified), the download footer is already permanent in `release.yml`'s `releaseBody`, and `generateReleaseNotes: true` writes the body on every release. Nothing referenced them.

- Moved `docs/lastfm-api-reference.md` to `src/lib/lastfm/API-REFERENCE.md`. `docs/` is the published GitHub Pages root, so an engineering protocol reference did not belong in the public site; it sits next to the code that implements it now.

- Added the Last.fm ASCII parameter-ordering trap to `areas/lastfm.md` before deleting the source file, since it was documented nowhere else.

- Added a constraint recording that `docs/` is published rather than a scratch folder, which is the rule that keeps it clean.

- Enabled the changelog module.

- Rebuilt the memory tree for Protocol 0.8. The manifest had no canonical routing sections and no `subjects.md`, so every strict read and check failed; it is now a generated-shape manifest with a stable project id and eight enabled areas.

- Split 169 root decisions and 76 rejections into eight routed areas: `playback`, `lyrics`, `sources`, `local-library`, `lastfm`, `platforms`, `desktop-shell`, `ui-system`. Root `decisions.md` went from 27,365 to ~650 tokens and `do-not-use.md` from 8,278 to ~370.

- Dropped superseded entries rather than archiving them. The 2026-08-09 desktop-lyrics geometry churn (window sizing, padding, clamping, the AMLL experiments) is represented by the four rules that still hold.

- Merged duplicates that had accumulated as separate entries: three Last.fm "what gets sent" entries, two source-dispatch entries, three quality-cache entries, and the two macOS shadow entries now that the later one supersedes the earlier.

- Rewrote the sync and permission material against the hardened code: sync auto-import disables newly discovered sources, the main window ships a real CSP, and every redirect hop is re-checked.

- Removed a privacy finding and corrected the GitHub Pages asset rule.

- Created eight Subjects and gave each a distinct Facet so `Scope + Subject + Facet` is unique. Audit went from 86 errors to zero; only near-limit budget warnings remain.

- Recorded a working rule: the CLI enforces fixed budgets regardless of what the manifest declares, so a budget line in `manifest.md` cannot silence an over-budget file. Scoped knowledge has to move into a routed area.
