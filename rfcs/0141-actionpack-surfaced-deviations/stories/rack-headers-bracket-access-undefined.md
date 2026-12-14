---
title: "RackHeaders union: bracket access on the Headers arm silently yields undefined"
status: draft
updated: 2026-12-05
rfc: "0141-actionpack-surfaced-deviations"
cluster: null
packages: ["rack"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Problem

In Ruby, `Rack::Headers < Hash` (rack/lib/rack/headers.rb:8), so `headers["location"]` works whichever middleware produced the response. Since trails#11120, `Response#toA` hands over a `Headers` (a ruby-compat `Hash`), but other paths still return a plain record. Examples are `DebugExceptions#render`, which in Rails is debug_exceptions.rb:133-134 and returns a literal Hash.

The exported `RackHeaders` type (packages/rack/lib/index.ts) is a union of `Headers` and `Record<string, string | string[]>`. On the `Headers` arm, `headers["x"]` type-errors under noImplicitAny. Behind a cast, it silently returns `undefined` at runtime. trailmap#247 hit this: a route-redirect test read `headers["location"]` and got `undefined`.

## Acceptance criteria

- One way to read a header works on every arm of `RackHeaders`, and it behaves like Ruby's `Hash#[]` on `Rack::Headers`. That can be indexable `Headers`, a uniform return type, or an exported reader helper.
- A rack test reads the same key from a `Headers`-backed response and from a plain-record response, and gets the same value from both.
