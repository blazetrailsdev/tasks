---
title: "ruby-compat has no Kernel#URI seat, so _url_host_allowed? calls URI.parse"
status: in-progress
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#11650
claim: "2026-12-21T01:29:06Z"
assignee: "autorun-gives-vitest-no-controller-test-case"
blocked-by: null
closed-reason: null
---

## Context

`ActionController::Redirecting#_url_host_allowed?`
(`vendor/rails/v8.0.2/actionpack/lib/action_controller/metal/redirecting.rb:232`)
calls `URI(url.to_s)`, the `Kernel#URI` function
(`vendor/ruby/v3.3.11/lib/uri/common.rb`, `def URI(uri)`): it returns a
`URI::Generic` argument unchanged, parses a String (or `to_str` object) with
`URI.parse`, and raises `ArgumentError` "bad argument (expected URI object or
URI string)" for anything else.

ruby-compat has `URI.parse` and no `Kernel#URI` seat, so the port
(`packages/actionpack/src/action-controller/metal/redirecting.ts`,
`_urlHostAllowed`, trails#8758) writes `URI.parse(String(url))`. The
`ArgumentError` half of Rails' `rescue ArgumentError, URI::Error` (`:238`) is
therefore never raised by the call it guards. The same spelling is used in
`action-dispatch/http/filter-redirect.ts:47` and
`action-controller/metal/request-forgery-protection.ts:741,753`; check each
against its Rails line before changing it, since some of those are
`URI.parse` in Rails too.

## Converged so far

Checked against trails `b93373ccb0` on 2026-12-01.

- ruby-compat exports `Kernel#URI` as `kernelURI` (`packages/ruby-compat/lib/uri/common.ts:402`); `rack-proxy/lib/proxy.ts` calls it.

## Acceptance criteria

- `_urlHostAllowed` (`packages/actionpack/lib/action-controller/metal/redirecting.ts`) calls `kernelURI` where `redirecting.rb:232` calls `URI(...)`. It still calls `URI.parse(String(url))`.
- Any other actionpack site whose Rails line is `URI(...)` calls it too.
