---
title: "oauth2's Net::HTTP adapter reads readTimeout and writeTimeout, as Faraday's request_timeout does"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

Faraday reads a timeout for each of read, write and open, with `:timeout` as the fallback (versions from `vendor/oauth2/v2.1.0/Gemfile.lock:143-147`; neither gem is vendored):

- faraday 2.15.0 `lib/faraday/adapter.rb`: `TIMEOUT_KEYS` maps `read:`, `open:` and `write:` to `:read_timeout`, `:open_timeout` and `:write_timeout`, and `request_timeout(type, options)` answers `options[key] || options[:timeout]`, raising `ArgumentError` with "Expected :read, :write, :open. Got ..." for another type.
- faraday-net_http 3.5.0 `lib/faraday/adapter/net_http.rb`, `configure_request`: calls `request_timeout(:read, req)`, `(:write, req)` and `(:open, req)`.
- faraday 2.15.0 `lib/faraday/options/request_options.rb` declares `read_timeout` and `write_timeout`.

`NetHttp#configureRequest` in `packages/oauth2/lib/connection.ts` (trails#12162) inlines that helper. It reads `timeout` and `openTimeout` only, and `RequestOptions` declares neither `readTimeout` nor `writeTimeout`. An untyped caller's `request: { openTimeout: 5, readTimeout: 2 }` gets Net::HTTP's 60-second read.

## Acceptance criteria

- `RequestOptions` has `readTimeout` and `writeTimeout`.
- `NetHttp` has `requestTimeout(type, options)` with Faraday's fallback and error, and `configureRequest` calls it for read, write and open, as `configure_request` does.
- `readTimeout` or `writeTimeout` with the default adapter sends the request through `Net::HTTP`, as `openTimeout` does, since `fetch` has neither setting.
- Tested against a local server: a response slower than `readTimeout` raises `OAuth2::TimeoutError` while `timeout` is longer.
- `packages/oauth2/README.md` lists both options.
