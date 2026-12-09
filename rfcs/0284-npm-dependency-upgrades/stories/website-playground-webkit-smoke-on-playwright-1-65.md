---
title: "Move the website to playwright 1.65 with the WebKit playground smoke green"
status: ready
updated: 2026-12-08
rfc: "0284-npm-dependency-upgrades"
cluster: website
packages: ["website", "browser-runtime"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The 2026-12-08 sweep (trails#11286) moved every playwright importer to 1.65.2
except `packages/website`, which is held at `1.60.0` exact
(`packages/website/package.json`). With the website on 1.65.2,
`Playground smoke (webkit)` in `playground.yml` failed on two consecutive pushes
(8a3d8ee, 66b22ea) while chromium and firefox passed:

```text
The app list did not load: Error: Error: The operation failed for an unknown transient reason (e.g. out of memory).
Error: the app did not boot
```

The first line is logged by `packages/website/playground/src/host/main.ts:1281`
when the app-list read rejects. The message is WebKit's `UnknownError`
`DOMException`, which its storage back ends (IndexedDB, OPFS) raise. The
workflow installs the browser build that the website's playwright version
ships, so 1.65.2 brought a newer WebKit. The cause is not explained:
monaco-editor moved to 0.58 in the same sweep and was not separately ruled out,
and the same WebKit change may reach real Safari users of the playground.

## Acceptance criteria

- [ ] The failure is reproduced on playwright 1.65.x WebKit and its cause named:
      which storage call in the app-list read rejects, and whether it is the
      WebKit build, the headless profile playwright gives it, or trails' code.
- [ ] Whether a current Safari release shows the same error is checked and
      recorded; if it does, the playground handles it for users, not only in the
      smoke test.
- [ ] `packages/website` is on the same playwright version as the rest of the
      workspace, and all three `Playground smoke` jobs are green on it.
- [ ] monaco-editor 0.58 is confirmed unrelated, or held and filed if it is not.

## Definition of done

Skipping WebKit in the smoke matrix, or retrying until it passes, does not
close this story.
