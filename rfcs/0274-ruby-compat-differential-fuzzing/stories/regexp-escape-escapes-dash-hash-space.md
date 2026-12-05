---
title: "Regexp.escape escapes -, # and space as MRI does"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: divergences
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11149
claim: "2026-12-05T10:14:12Z"
assignee: "compat-fuzz-specs-string-remaining"
blocked-by: null
closed-reason: null
---

## Context

`regexpEscape` (`packages/ruby-compat/lib/regexp.ts:17`) escapes a subset of
what MRI's `rb_reg_quote` (`vendor/ruby/v3.3.11/re.c:3999`) escapes: it leaves
`-`, `#` and space bare, because `\-`, `\#` and a backslash before a space are invalid identity
escapes under a `u`-flagged JS pattern. compat-fuzz `regexp-escape` records the
difference with `CONVERGEABLE regexp-escape-escapes-dash-hash-space`. The
operator declined to rule it PERMANENT on 2026-12-04.

## Acceptance criteria

- [ ] `regexpEscape` returns MRI's text for `-`, `#` and space, and the
      callers that splice it into a `u`-flagged JS pattern (e.g.
      `ParameterFilter#precompileFilters`) translate the escape at that
      boundary.
- [ ] The `permanent` entry in `fuzz/specs/regexp-escape.ts` is deleted, and the spec
      matches on 2,000 cases at seed 1.
