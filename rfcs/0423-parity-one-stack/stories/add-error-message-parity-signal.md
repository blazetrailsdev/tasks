---
title: "Add a raise-message parity signal to parity:api"
status: claimed
updated: 2026-12-26
rfc: "0423-parity-one-stack"
packages: [scripts]
cluster: null
deps:
  - stats-feed-pinned-to-the-parsers-trailmap-runs
deps-rfc: []
est-loc: 550
priority: 7
pr: null
claim: "2026-12-26T19:58:33Z"
assignee: "dead-port-gate-skips-class-methods-and-public-functions"
blocked-by: null
closed-reason: null
---

## Context

CLAUDE.md's fidelity contract requires "same error class, same message string,
same raise site", but the 2026-08-03 api-signals audit found zero tooling for
message strings: `scripts/api-compare/literals.ts` compares only
default/constant values (587 compared, 1 differing), and error CLASS names
surface only as declarations via `parity:api`. Raise-site message strings are
unmeasured.

Proposed shape: extract `raise Klass, "literal"` sites in
`scripts/api-compare/extract-ruby-api.rb` alongside the existing call-walk
(`walk_for_calls`), match against `throw new Klass("literal")` in
`scripts/api-compare/extract-ts-api.ts`, per matched method pair; ratchet with
the shared baseline machinery from `lint-call-mismatches.ts`
(`diffAgainstBaseline` / `reseed` / `missingScope`). Interpolated messages
(`#{...}` / template literals) need a normalization story — comparing the
literal fragments around the interpolation is likely sufficient for a first
cut.

## Acceptance criteria

- A new advisory dimension in `parity:api` output lists matched pairs whose
  Ruby body raises with a message literal the TS body does not throw
  (class mismatch or message-fragment mismatch).
- A seeded only-shrink baseline plus lint gates new mismatches in CI, same
  contract as the call ratchets (NEW fails, STALE fails, partial-scope guard).
- `weakCalls`-style noise control: raises whose class resolution is ambiguous
  are excluded from the population, not baselined.

## Re-verified 2026-08-17 (draft sweep)

Still valid. `ls scripts/api-compare/` shows no error/message/raise extractor — the
dimension remains unbuilt. `literals.ts` still compares only default/constant
values (698 compared, 1 differing on the 2026-08-17 run, up from 587).
Title was a slug placeholder; set to a real title.

## Under the parity-one-stack RFC, 2026-12-24

- Take a fresh count on `main` first and put it in the PR body. The counts above are months old, and
  paths under `scripts/api-compare/` are now under `packages/parity/lib/api-compare/`.
- Report the class and the message fragments as two counts, so that a noisy one can stay report-only.
- The gate is one more entry in the `GATES` table of `packages/parity/lib/comparison.ts`.
- **Stats database.** The count reaches the stats database only as a new key under `marks` in
  `package-summary.json`, which trailmap stores without a change. The gate prints no line that has the
  shape of a compare summary, its CI command is classified as no compare step, and it changes no
  existing summary line.
