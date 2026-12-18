---
title: "Chat bench: the k6 HTTP mix and its smoke check"
status: in-progress
updated: 2026-12-18
rfc: "0381-chat-request-path-benchmark"
cluster: workload
packages: [examples, scripts]
deps: [chat-bench-seed-and-boot]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11558
claim: "2026-12-18T18:47:56Z"
assignee: "chat-bench-http-workload"
blocked-by: null
closed-reason: null
---

## Context

Conduit takes its load script and its checks from the twelve-dollar challenge
(`bench/load.js`, `test/test.sh`). Chat has no equivalent: `chatter.js` is a
cable test. Routes to cover are in `examples/chat/config/routes.ts`.

## Acceptance criteria

- [ ] A k6 script signs in by session cookie and mixes the room page, message paging (before and after), posting a message with its CSRF token, and search
- [ ] The mix's weights are constants in one place, with the reason for each
- [ ] Every response is checked for status and for content that only a correct page has, and the thresholds fail the run on errors
- [ ] A smoke check makes each request once and runs before every measured run
- [ ] The script and the smoke check use only URLs, cookies and markup that upstream Campfire also serves, so `chat-bench-rails-solid-baseline` runs them unchanged
- [ ] k6 libraries are local files; nothing is fetched from a CDN during a run
