---
title: "http-cache-last-modified-is-a-time"
status: in-progress
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11487
claim: "2026-12-15T23:21:24Z"
assignee: "http-cache-last-modified-is-a-time"
blocked-by: null
closed-reason: null
---

## Context

`ActionDispatch::Http::Cache::Response#last_modified` answers `Time.httpdate(...)`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/http/cache.rb:166-170`), and
`Request#not_modified?` compares it with `if_modified_since`, also a `Time`
(`cache.rb:12-25`). trails' `packages/actionpack/lib/action-dispatch/http/cache.ts`
answers a JS `Date` from `Response#lastModified` (via the module-private `parseHttpDate`
/ `MONTHS` / `RFC1123_RE`), so `notModified` converts the request's `Time` to
milliseconds to compare (left by trails#11474).

## Acceptance criteria

- [ ] `Response#lastModified` answers a `Time` parsed with `Time.httpdate`; `parseHttpDate`, `MONTHS` and `RFC1123_RE` are deleted.
- [ ] `notModified` compares `since >= modifiedAt` on `Time` with no millisecond conversion; `CacheResponseLike.lastModified` is a `Time`.
- [ ] Callers of `lastModified` / `fresh` (`action-controller/metal/conditional-get.ts` and tests) are updated.
