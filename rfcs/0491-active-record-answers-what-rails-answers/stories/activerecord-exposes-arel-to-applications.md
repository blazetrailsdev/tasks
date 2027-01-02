---
title: "An application cannot reach Arel nodes: @blazetrails/arel is only a transitive dependency of activerecord"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: application-surface
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

Found on trailmap#99. `/search` needed `LENGTH(x) - LENGTH(REPLACE(x, needle, ''))`. In Rails an app has `Arel::Nodes::NamedFunction` from activerecord. In trails, `@blazetrails/arel` is a dependency of `@blazetrails/activerecord` (its package.json) but is neither re-exported by it nor resolvable from a pnpm application: `packages/activerecord/lib/index.ts` exposes no Arel namespace. Only the node methods reachable from `arelTable.get(...)` work, such as `.lower()`.

## Acceptance criteria

- An application depending only on `@blazetrails/activerecord` can build `Arel.Nodes.NamedFunction` and `Arel.Nodes.Quoted`.
- `trails new` output typechecks such an import, with a test in activerecord.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

The package root has no `Arel`.
