# Area: Playback

Memory here applies only when touched files or task scope match this area.

## MC-AREA-20261102-f338d31a — Queue list and Clear placement

Status: active
Scope: area:playback
Entry-Type: decision
Subject: MC-SUBJ-20261021-96c635c5
Facet: interface
Evidence:
- repo:src/components/queue/PlayQueue.tsx

Decision:
The queue list uses the shared `ScrollArea`, never a hand-styled native scroller, and Clear is a drawer-header action, not a footer button.

Reason:
The drawer opens from the bottom-right, so a footer Clear sat under the pointer that opened it.

## MC-AREA-20261021-00000001 — A forced play request is never redundant

Status: active
Scope: area:playback
Entry-Type: decision
Subject: MC-SUBJ-20261021-96c635c5
Facet: behavior
Evidence:
- repo:src/lib/playRequest.ts

Decision:
`play()` takes `opts.force`, bypassing the same-song short-circuit and the same-file seek branch. Every deliberate reload must pass it.

Reason:
Without `force` the reload is dropped and playback never resumes. Keep `playPending`; it stops a double-press.

## MC-AREA-20261215-f338d31c — "无法播放，请换其他音源" is the audio-load failure, not "no source"

Status: active
Scope: area:playback
Entry-Type: decision
Subject: MC-SUBJ-20261021-96c635c5
Facet: interface
Evidence:
- repo:src/lib/playError.ts
- repo:src/lib/i18n.ts

Decision:
That wording is `player.err.invalidAudio`, emitted when a URL was obtained but the audio fetch/decode failed. "没有已启用的音源" (`sources.err.noEnabled`) is a different message from the resolver; seeing invalidAudio means at least one source returned a URL and the failure is downstream of resolution.

Reason:
Users describing "无法播放，请换其他音源" were misdiagnosed twice as a missing-source problem. Match the exact wording against `src/lib/i18n.ts` before investigating.

## MC-AREA-20261215-f338d31b — The source-race probe fails closed on unreachable URLs

Status: active
Scope: area:playback
Entry-Type: decision
Subject: MC-SUBJ-20261021-96c635c5
Facet: behavior
Evidence:
- repo:src/lib/audioUrlProbe.ts

Decision:
`fetchContentLength` returns `REJECT` when neither the HEAD nor the Range GET proved the host answers, and when the Range GET gets a non-2xx status unless HEAD already succeeded. Only a reachable host that omitted its length may stay `null` ("couldn't tell"), which `looksLikeRealAudio` still treats as acceptable.

Reason:
A source script can return a forwarding/proxy URL instantly without contacting anything upstream. With the old fail-open, a probe that threw (DNS failure, 522 empty body) returned `null` and `looksLikeRealAudio` said yes, so the dead link won `raceMusicUrlWave` and the user saw "无法播放，请换其他音源" (invalidAudio). Real sources answering a few hundred ms later never got a turn. Pinned by `scripts/check-audio-url-probe.mjs`.

## MC-AREA-20261021-00000002 — One owner per playback failure

Status: active
Scope: area:playback
Entry-Type: decision
Subject: MC-SUBJ-20261021-96c635c5
Facet: architecture
Evidence:
- repo:src/lib/audio.ts

Decision:
The HTML element reports through `onError`; Web Audio reports only by rejecting its awaited promise. A rejected `loadPromise` is cleared so a retry re-requests.

Reason:
Reporting on both channels closed the listen session before the retry ran, logging a bogus near-zero-length play.

## MC-AREA-20261021-00000003 — A quality change touches only the audio source

Status: active
Scope: area:playback
Entry-Type: decision
Subject: MC-SUBJ-20261021-96c635c5
Facet: data-model
Evidence:
- repo:src/stores/playerStore.ts

Decision:
A quality reload keeps the cover, lyrics and duration; only quality and status change. The per-song choice is authoritative in `songQualityPrefs.json`, not on the queue item.

Reason:
Clearing them blanked the cover and snapped the seek bar to 0:00, and the queue is replaced constantly.

## MC-AREA-20261021-00000004 — The playback clock is an external store

Status: active
Scope: area:playback
Entry-Type: decision
Subject: MC-SUBJ-20261021-96c635c5
Facet: performance
Evidence:
- repo:src/lib/audio.ts

Decision:
Subscribers read a position cached at the clock boundary, published on audio events or animation frames.

Reason:
A live `currentTime` changes between React 19 snapshot reads, driving the maximum-update-depth error that blanked the macOS WebView.

## MC-AREA-20261021-00000005 — Restore the queue without blocking startup

Status: active
Scope: area:playback
Entry-Type: decision
Subject: MC-SUBJ-20261021-96c635c5
Facet: lifecycle
Evidence:
- repo:src/lib/playbackSession.ts

Decision:
Restore the queue and current song immediately; attach audio and seek only when the file is on disk. Reload lyrics in the background.

Reason:
Resolving a remote URL at startup delays the first frame.
