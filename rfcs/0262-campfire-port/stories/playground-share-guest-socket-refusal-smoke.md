---
title: "Smoke: a Share app guest's refused socket closes with 1006, and the chat share step runs on Firefox"
status: in-progress
updated: 2026-12-22
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11718
claim: "2026-12-22T17:25:06Z"
assignee: "playground-firefox-webkit-analyze-images"
blocked-by: null
closed-reason: null
---

## Context

trails#11682 tunnels a Share app guest's Action Cable socket over the share's data channel. The host refuses a guest socket in `connect` in `packages/website/playground/src/host/share.ts` when any of these hold: the URL does not parse, its scheme is not `ws:`/`wss:`, its socket id is already in use, `local()` or `allowed()` rejects the path, or no runtime frame is running. The refusal is a `close` frame with code 1006. The chat share step in `packages/website/playground/scripts/smoke.mjs` covers only the happy path, and only on Chromium: the local signaling server (`signaling/local.ts`) runs only for dev-mode Chromium smokes.

## Acceptance criteria

- The smoke opens a guest socket to a path `allowed()` refuses (for example under `preview/<key>/trails/`), and checks the guest receives a `close` with code 1006 and the runtime logs no upgrade.
- The chat share step also runs on Firefox, or the story records why the signaling server cannot run there.
