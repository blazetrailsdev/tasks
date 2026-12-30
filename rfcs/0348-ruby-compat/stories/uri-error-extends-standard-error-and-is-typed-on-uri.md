---
title: "URI::Error extends StandardError and is typed on URI"
status: draft
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`URI::Error` is `class Error < StandardError` (`vendor/ruby/v3.3.11/lib/uri/common.rb:140`), and
`InvalidURIError`, `InvalidComponentError` and `BadURIError` extend it (`common.rb:144-152`).
`packages/ruby-compat/lib/uri/common.ts:54` writes `class Error extends globalThis.Error`. Its JSDoc says
Ruby's `StandardError` is the JS `Error`, which is no longer so: ruby-compat has a `StandardError` class
(`packages/ruby-compat/lib/standard-error.ts:47`), which its other library errors extend.

`URI` also has the four classes only through `constSet` (`uri/common.ts:403-406`), so `URI.Error` works at
run time and is a type error. `trails-parity scaffold` therefore imports them flat, unlike `Zlib.Error` or
`Timeout.Error` (`FLAT_ERRORS` in `packages/app-parity/lib/scaffold.ts`).

## Acceptance criteria

- `URI::Error` extends ruby-compat's `StandardError`, and the JSDoc no longer says otherwise.
- `URI.Error`, `URI.InvalidURIError`, `URI.InvalidComponentError` and `URI.BadURIError` typecheck.
- `scaffold` writes them as `URI.<name>`, and the `URI` row of `FLAT_ERRORS` is gone.
