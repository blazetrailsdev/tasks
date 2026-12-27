---
title: "writebook-session-test-expects-an-ip-rails-calls-spoofed"
status: done
updated: 2026-12-27
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11949
claim: "2026-12-27T18:21:29Z"
assignee: "writebook-session-test-expects-an-ip-rails-calls-spoofed"
blocked-by: null
closed-reason: null
---

## Context

`examples/electron-writebook/test/controllers/sessions-controller.test.ts:54`,
"create records the proxy's client IP over a client-sent Forwarded header", fails
with `IpSpoofAttackError`. It sends `X-Forwarded-For: 1.2.3.4` with
`Forwarded: for=9.9.9.9` and expects the session to record `1.2.3.4`.

Rails 8.1.4.1 raises for that request: `check_ip` compares the client in
`X-Forwarded-For` with the forwarded client and raises where they differ
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/middleware/remote_ip.rb`).
The port does the same
(`packages/actionpack/lib/action-dispatch/middleware/remote-ip.ts`, `checkIp`).
The test dates from the example's first commit (#10716).

## Acceptance criteria

- [ ] The test is checked against Writebook's own behaviour on Rails 8.1.4.1, and
      expects that or is removed.
- [ ] `pnpm test test/controllers/sessions-controller.test.ts` passes in
      `examples/electron-writebook`, with `checkIp` still matching Rails.
