---
title: "ruby-compat: re-measure rbFSend's method-send row after the reader cache (54 ns before, 63-66 ns after, noisy host)"
status: in-progress
updated: 2026-12-03
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11071
claim: "2026-12-03T20:56:39Z"
assignee: "method-send-row-after-reader-cache-is-remeasured"
blocked-by: null
closed-reason: null
---

## Context

trails#11002 added a per-prototype reader cache to `rbFSend`
(`packages/ruby-compat/lib/object.ts`, `_methodFor` / `_readerFor`). The
entry `_methodFor` keeps per prototype grew from a `Map<string, AnyFunction>`
to `{ serial, methods: Map<string, AnyFunction | null>, readers }`, and the
method path gained one `method === null` test for a name the walk already
found to be an accessor.

On `scripts/bench/ruby-compat-dispatch.mts` the plain method-send row read
54 ns before the PR and 63-66 ns after it. The host was at load average 5-10
for every run, and the delta could not be separated from that noise, so it was
recorded in the PR body and not resolved. MRI's `rb_f_send`
(`vendor/ruby/v3.3.11/vm_eval.c:1330`) resolves a method and an attr reader
through one method-entry lookup; the port should not charge a method send for
the reader cache beside it.

`send-resolves-through-the-same-method-entry-lookup` (same RFC) reworks this
lookup; if it lands first, re-measure there and close this one against it.

## Acceptance criteria

- On a quiet host, `pnpm build` in `packages/ruby-compat`, then
  `pnpm tsx scripts/bench/ruby-compat-dispatch.mts` at `5ac84da14a` and at its
  parent: record the method-send row for both, five runs each, in the PR body.
- If the row regressed, a method send is back at or under the parent's figure
  with the getter-send row still under 80 ns.
- If it did not regress, close this story `FALSIFIED:` with the two sets of
  figures.
- No existing test changes.
