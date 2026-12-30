---
title: "The free fetch's superseded-default warning names hash.ts, not the caller"
status: draft
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rb_hash_fetch_m` warns `block supersedes default value argument` through `rb_warn` (`vendor/ruby/v3.3.11/hash.c:2186-2189`), which prefixes the Ruby line that called `fetch` (`vendor/ruby/v3.3.11/error.c:422` `rb_warn`, `with_warning_string`).

trails#12078 added the warning to both ports in `packages/ruby-compat/lib/hash.ts`, the free `fetch` (`:165`) and `Hash#fetch` (`:1980`), each with `{ uplevel: 1 }`. When the free `fetch` gets a `Hash` receiver it delegates with `own.call(receiver, key, arg, last)` (`:200`), so `uplevel: 1` inside `Hash#fetch` resolves to that delegating line. Run on the built output, `fetch(new Hash([["k", 1]]), "j", 2, block(() => 3))` writes `.../ruby-compat/dist/hash.js:103: warning: block supersedes default value argument`, not the caller's file and line. The text is right; the location is not. A plain-object receiver and a direct `hash.fetch(...)` are both right.

## Acceptance criteria

- [ ] The warning names the caller's file and line for a `Hash` receiver reached through the free `fetch`, and is written once.
- [ ] The existing "warns that a block supersedes the default" test in `packages/ruby-compat/test/hash.trails.test.ts` covers that receiver and asserts the test file's path in the line.
- [ ] `Hash#fetch` takes no parameter that `rb_hash_fetch_m` lacks.
