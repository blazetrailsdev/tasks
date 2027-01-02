---
title: "json-generate-takes-float-digits-from-grisu2"
status: ready
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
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

`fpconvDtoa` in `packages/ruby-compat/lib/json.ts` takes a Float's digits from
`Number#toExponential`, which gives the shortest digits that read back as the same
Float. json 3.0.1 takes them from Grisu2
(`vendor/json/v3.0.1/ext/json/ext/vendor/fpconv.c:299` `grisu2`, called at `:472`),
which is not always shortest. The layout of the digits already matches (`emit_digits`).

Run on real Ruby, json 3.2.0, 280 of 200,000 Floats made from random bits were spelled
with other digits than `Float#to_s`:

    JSON.generate([-4.914633095807629e-46])  # [-4.9146330958076294e-46]
    JSON.generate([1.961771794688198e-23])   # [1.9617717946881979e-23]

Both spellings read back as the same Float, so only a consumer of the exact text notices
(a signature, a digest, a snapshot).

## Acceptance criteria

- [ ] `grisu2` and the helpers it calls in `fpconv.c` are ported, and `fpconvDtoa` takes its digits and exponent from it.
- [ ] A fixture of at least 1,000 random Floats spelled by json 3.0.1, including ones Grisu2 does not shorten fully, matches byte for byte.
- [ ] The time to generate an Array of Floats is benched before and after, and the numbers are in the PR.
