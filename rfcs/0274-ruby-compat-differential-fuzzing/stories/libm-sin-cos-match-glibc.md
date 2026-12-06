---
title: "Port glibc's s_sin.c so sin/cos match MRI bit for bit"
status: in-progress
updated: 2026-12-06
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11179
claim: "2026-12-06T01:49:27Z"
assignee: "libm-sin-cos-match-glibc"
blocked-by: null
closed-reason: null
---

## Context

trails#11092 replaced V8's `Math.sin` / `Math.cos` in `rbDblComplexNewPolarPi`
(`packages/ruby-compat/lib/numeric.ts`, `_sin` / `_cos`; MRI
`vendor/ruby/v3.3.11/complex.c:690-721`) with correctly rounded routines.
MRI calls glibc's `sin` / `cos` (`sysdeps/ieee754/dbl-64/s_sin.c`,
`branred.c`), which are not correctly rounded: on 20,000 random arguments
glibc 2.39 differs from the correctly rounded result on 39, e.g.
`cos(8.068425320639225)` is `-0.21280389031862385` in glibc and
`-0.21280389031862382` correctly rounded (exact `-0.212803890318623831…`).
The compat-fuzz `numeric-pow` spec matches at seeds 1 and 5, but other seeds
can reach these inputs.

## Acceptance criteria

- [ ] Port glibc's `do_sin` / `do_cos` table method (`s_sin.c`, `sincostab`, `usncs.h`) and `branred.c`'s reduction in place of the fixed-point series, cited to glibc.
- [ ] The 39 inputs and a 100k random sweep match MRI's `Math.sin` / `Math.cos` bit for bit.
