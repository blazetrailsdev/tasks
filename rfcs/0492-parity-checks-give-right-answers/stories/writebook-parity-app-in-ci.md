---
title: "Run parity:app writebook with floors in CI"
status: ready
updated: 2027-01-01
rfc: "0492-parity-checks-give-right-answers"
cluster: app-comparison
packages: ["app-parity", "parity"]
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

`pnpm parity:app writebook` (trails#10907) runs only locally. The Unit Tests CI job has no `vendor/` tree, so the Ruby extractor (`scripts/parity/app-compare/extract-ruby-app.rb`) cannot read `vendor/writebook/v1.2.9`. Today it reports API 296/307 and tests 312/315. Nothing stops a regression.

## Acceptance criteria

- A CI step in a job that populates `vendor/` (as the Rails API/Test Comparison job does) runs `pnpm parity:app writebook --min-api <current> --min-tests <current>`.
- The floors are set to the current percentages, and only ever raised.

## Re-checked 2027-01-01

Against trails `a376c22157`. Read in the code, not run. Where this note and the text above disagree, this note is current.

CI runs `pnpm parity:app --manifest` (`.github/workflows/ci.yml:2843`), in a job that has `vendor/`, and never compares writebook. The tool is in `packages/app-parity` now. The counts above are old, so measure before setting the floors. `writebook-adopts-app-parity` in RFC 0394 waits for this story, and three more ready stories there wait for that one.
