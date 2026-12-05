---
title: "The playground smoke passes on Firefox, OPFS path included"
status: blocked
updated: 2026-12-05
rfc: "0270-browser-app-images"
cluster: null
packages: ["browser-runtime", "website"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11151
claim: "2026-12-05T11:39:18Z"
assignee: "playground-smoke-passes-on-firefox"
blocked-by: "Playwright Firefox (Juggler) bypasses the service worker for later navigations (trails#10828); filing it upstream on microsoft/playwright awaits the operator's OK. trails#11151 lands the playground-side Firefox fixes."
closed-reason: null
---

## Context

Collapses three Firefox stories: this one, `sqlite-wasm-opfs-firefox-smoke` and `playground-smoke-firefox-service-worker-bypass` (moved from RFC 0136). All three are the same failure seen at different times.

- **CI never runs Firefox.** `.github/workflows/playground.yml`'s `browsers` job picks `["chromium","webkit"]`.
- **Boot stalls locally.** `BROWSER=firefox node scripts/smoke.mjs` (`packages/website/playground/scripts/smoke.mjs`) times out at the first-boot `waitForFunction` before the host logs anything. Unmodified main fails the same way (seen at 2a609f988d and b3f1ff49d6).
- **Likely cause, from 2026-11-27.** Under Playwright 1.60 Firefox (Juggler), the runtime frame reports `navigator.serviceWorker.controller` set. Even so, its `import()` of `/rt/<tab>/<session>/vfs/config/environment.ts` reaches the preview server (404, `NS_ERROR_CORRUPTED_CONTENT`), so `public/sw.js`'s fetch handler never answers it. A minimal repro in trails#10828's body points at Juggler never letting a service worker control a reloaded page. Real (non-Playwright) Firefox was never checked.
- **Untested on Firefox as a result.** The OPFS worker (trails#11035, `lib/sqlite-worker.ts`, `lib/expo-sqlite-opfs.ts`) and the extensionless-import reload step (trails#11097) were verified only on Chromium and WebKit.

## Acceptance criteria

- [ ] Establish whether the stall is Playwright-Firefox-only or happens in real Firefox. Fix the playground, or file it upstream with the repro and record the link here (and `tasks block` this story on it).
- [ ] `BROWSER=firefox pnpm playground:smoke` passes in full, including: - "a second page on the same app boots on the holder's copy" - "a browser without OPFS runs on sql.js in memory and says so" - the extensionless-import reload step
- [ ] The playground CI matrix runs firefox, or the PR records why it does not.
