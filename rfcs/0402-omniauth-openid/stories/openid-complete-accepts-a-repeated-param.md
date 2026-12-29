---
title: "openid-complete-accepts-a-repeated-param"
status: draft
updated: 2026-12-29
rfc: "0402-omniauth-openid"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Consumer#complete` signs the user in when the callback repeats a param such as
`a[]=1&a[]=2`. ruby-openid raises: `Consumer#complete` calls
`Message.from_post_args(query)` first
(`vendor/ruby-openid/v2.9.2/lib/openid/consumer.rb:283-284`), which raises
`ArgumentError`, `"Query dict must have one value for each key, not lists of values.  Query is #{args.inspect}"`
(`vendor/ruby-openid/v2.9.2/lib/openid/message.rb:117-121`).

In `packages/omniauth-openid/lib/rack/openid.ts`, `flattenParams` returns an array for
such a key, as `Rack::Utils.parse_query` does, and `Consumer#complete` declares
`query` a `Record<string, string>` and never checks it. Found by the reviewer of
trails#12005 with a signed assertion; older than that PR.

## Acceptance criteria

- [ ] `Consumer#complete` raises `ArgumentError` with ruby-openid's message when any
      value of `query` is an array, before it looks at the namespace or the mode.
- [ ] The declared type of `query` admits the arrays `flattenParams` returns.
- [ ] A test in `packages/omniauth-openid/test/rack/openid.trails.test.ts` covers it
      and fails on the current code.
