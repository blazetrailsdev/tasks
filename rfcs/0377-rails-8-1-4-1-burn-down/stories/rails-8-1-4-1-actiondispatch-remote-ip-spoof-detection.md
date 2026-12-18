---
title: "rails-8-1-4-1-actiondispatch-remote-ip-spoof-detection"
status: in-progress
updated: 2026-12-18
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: burn-down
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11545
claim: "2026-12-18T09:31:47Z"
assignee: "json-gem-coder-encoder"
blocked-by: null
closed-reason: null
---

## Context

`rails-8-1-4-1-actiondispatch-http` (trails#11474) left the new `RequestIP`
spoof-detection tests unported, saying they exercise `middleware/remote_ip.rb`
changes owned by `rails-8-1-4-1-actiondispatch-middleware`. That story is done
too and did not port them, so nothing owns them now. At trails `b721d14ceb`,
`pnpm parity:test -- --missing` still reports all ten missing from
`packages/actionpack/test/action-dispatch/dispatch/request.test.ts`
(`vendor/rails/v8.1.4.1/actionpack/test/dispatch/request_test.rb`, from line 153):

- `RequestIP > remote ip spoof detection with both headers`
- `RequestIP > remote ip spoof detection with conflicting Forwarded and X-Forwarded-For`
- `RequestIP > remote ip spoof detection with the X-Forwarded-For client listed before a spoofed Forwarded address`
- `RequestIP > remote ip spoof detection with conflicting Forwarded and X-Forwarded-For carrying a port`
- `RequestIP > remote ip spoof detection with the X-Forwarded-For client spelled differently in Forwarded`
- `RequestIP > remote ip spoof detection with conflicting Forwarded and X-Forwarded-For when Rack reads only Forwarded`
- `RequestIP > remote ip spoof detection with unparseable Forwarded hiding X-Forwarded-For`
- `RequestIP > remote ip with agreeing Forwarded and X-Forwarded-For`
- `RequestIP > remote ip with Forwarded and trusted-proxy-only X-Forwarded-For`
- `RequestIP > remote ip with conflicting Forwarded and X-Forwarded-For and spoof detection disabled`

The same PR also left the port-stripping assertions in `RequestIP > remote ip`
(`request_test.rb:84`) and `RequestIP > remote ip v6` (`:323`). Their two rows
in `vendor/rails/bump-ledger/rails.tests.json` still carry the done story's id,
`rails-8-1-4-1-actiondispatch-http`.

`RemoteIp::GetIp#calculate_ip` (`middleware/remote_ip.rb:138`) is the body
these tests drive; trails' twin is
`packages/actionpack/lib/action-dispatch/middleware/remote-ip.ts`.

## Acceptance criteria

- [ ] The ten tests above are ported, converging `remote-ip.ts` onto
      `remote_ip.rb` v8.1.4.1 where they fail.
- [ ] `remote ip` and `remote ip v6` assert Rails 8.1's port-stripped values.
- [ ] Both `request_test.rb` rows are gone from `rails.tests.json`.
