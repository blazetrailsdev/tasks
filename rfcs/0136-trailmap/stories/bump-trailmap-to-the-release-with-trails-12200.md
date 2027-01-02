---
title: "Bump trailmap to the first trails release with trails#12200 (Arel exported from activerecord)"
status: draft
updated: 2027-01-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#12200 (`8468d556d2`, merged 2027-01-02T13:03Z) exports `Arel` from the `@blazetrails/activerecord` package root. It merged after `0.1.0-alpha0.23` was published (2027-01-01T21:50Z), and on 2027-01-02 npm had no later release or RC. trailmap pins `0.1.0-alpha0.23` (`package.json`), whose `dist/index.d.ts` has no `Arel`.

`count-search-mentions-in-sql` needs it: `app/models/concerns/search.ts` has to build `Arel.Nodes.NamedFunction` for `LENGTH` and `REPLACE`.

This waits for the first trails release that contains trails#12200.

CLAUDE.md: a bump is its own PR, with nothing else in it.

## Acceptance criteria

- Every `@blazetrails/*` version in trailmap's `package.json` is one release that contains trails#12200.
- `import { Arel } from "@blazetrails/activerecord"` resolves and typechecks in trailmap.
- The PR changes nothing else, except `tmp/openapi.json` when its generator writes a different document.
- `count-search-mentions-in-sql` is unblocked.
