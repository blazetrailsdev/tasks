---
title: "compat-fuzz reports coverage of cited ruby-compat exports, and records permanent gaps"
status: draft
updated: 2026-12-03
rfc: "0000-ruby-compat-differential-fuzzing"
cluster: tooling
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The RFC's Verification target is "every ruby-compat export with an MRI
counterpart", and nothing counts that set today. The
`ruby-compat-needs-mri-citation` lint requires each exported ruby-compat
declaration to cite `vendor/ruby/<version>/<file>:<line>`, so the cited exports
are the inventory. A spec names its function in its `ts` call
(`packages/ruby-compat/fuzz/specs/*.ts`).

## Acceptance criteria

- [ ] `pnpm compat:fuzz coverage` lists each cited ruby-compat export, whether a spec calls it, and per-file totals.
- [ ] A committed exclusion list (`fuzz/coverage-exclude.json`) holds exports that cannot be fuzzed (I/O, threads, process, sockets), each with a one-line reason. It is only-shrink.
- [ ] A spec accepts a `permanent: [{ match, receipt }]` field (RFC "Permanent gaps"). Each receipt is `PERMANENT <citation>` or `CONVERGEABLE <story-id>`, and any other shape is refused. A matched case reports as `permanent` and does not fail `run`. An unmatched receipt, or a `CONVERGEABLE` one naming a closed story, reports as stale. `regexp-escape`'s `- # space` strip moves into this field.
- [ ] The README of this RFC states the uncovered count once this story lands.

## Verification

```sh
pnpm compat:fuzz coverage
```
