---
rfc: "0492-parity-checks-give-right-answers"
title: "Parity checks give right answers"
status: active
created: 2027-01-01
updated: 2027-01-01
owner: "@deanmarano"
packages:
  - actionmailer
  - actionpack
  - activerecord
  - activesupport
  - app-parity
  - bcrypt
  - builder
  - ember-cli-trails
  - flipper
  - jwt
  - kaminari
  - msgpack
  - nokogiri
  - omniauth
  - omniauth-oauth2
  - omniauth-saml
  - parity
  - redis
  - scripts
clusters:
  - app-comparison
  - calls-and-receipts
  - extraction-and-pairing
  - test-comparison
  - local-tooling
related-rfcs:
  - "0126-fidelity-tooling-continuation"
  - "0332-parity"
  - "0394-rails-app-migration-parity"
  - "0423-parity-one-stack"
priority: 5
---

# RFC 0492 — Parity checks give right answers

## Summary

The parity checks decide whether trails matches Rails, so a wrong answer from them hides real faults or makes a port look wrong. Today a gate passes a file that does not parse, a dropped call goes unreported, and `parity:test` lists ported tests as missing. This RFC takes 33 open stories from the parity package RFC. Each one makes a check give the right answer, or stops a tool from damaging what it checks.

## Motivation

Every story was compared with trails `main` at `00ffb1e3a4` (2027-01-01). Two words say how:

- **Ran:** the fault was reproduced by running that commit. 16 stories.
- **Read:** the code at that commit still has the shape the story describes. It was not run. 17 stories.

**Some of what I ran, and what happened:**

| Case                                                                                 | Right answer          | trails                            |
| ------------------------------------------------------------------------------------ | --------------------- | --------------------------------- |
| Delete a ported `transform_keys!` call in flipper, then run the call gate            | one mismatch          | 0 mismatches                      |
| Give the promise gate a file that holds only `const = ;`                             | it fails              | OK                                |
| `eslint --fix` on `/** @internal @noRailsEquivalent CONVERGEABLE some-story */`      | unchanged             | `/** @internal */`                |
| `eslint --fix` on a `PERMANENT-SKIP` with its citation on the next line              | unchanged             | the citation is deleted           |
| Build the Rails error manifest, which `pnpm lint` does first, with `vendor/` present | it builds             | it throws, so lint does not start |
| `parity:test --package jwt`, fully ported                                            | 652 of 652            | 617 of 652, and 7 wrong describes |
| `parity:test --package nokogiri`, tests named with a Symbol                          | 26 more tests counted | none of them counted              |
| `parity:test --package kaminari`, names that contain `>`                             | no wrong describe     | 4                                 |
| `parity:test --package omniauth-saml`                                                | no wrong describe     | 4                                 |
| `parity:test --package omniauth-oauth2`                                              | no extra test         | 5                                 |
| `parity:api --package ember-cli-trails --inheritance`                                | 18 of 18              | 17 of 18                          |

**Wrong answers go both ways.** Some of these let a fault through: the call gate, the promise gate, the stale-receipt gate and the body pins. Others report a fault that is not there, and the usual answer is a receipt or a workaround in the port.

The estimates add up to 3,590 LOC.

### Where the stories come from

All 33 were moved here, in the PR that adds this RFC, from 0332-parity (33). The two writebook stories were read at trails `a376c22157`, later the same day. RFC 0423, "Parity: one stack, verdicts you can trust", was the last RFC for this tooling. It is closed, and the stories it left open are in 0332-parity.

## Design

### Rules for every story

- Start with a fixture that the check gets wrong on `main`, and keep it as the test.
- Fix the check, not the port. Do not add a receipt, an exclusion or a skip to make a count move.
- Run the full comparison before and after, and list every package whose count changed in the PR. Explain each one.
- A fix may uncover real faults in ports. Fix a small one in the same PR. File the rest as stories in the package's RFC, and do not loosen the new check to hide them.
- Tighten the marks that the fix lowers, and delete the workarounds the story names.

Each story file ends with a "Re-checked 2027-01-01" note. It gives the current result, and corrects file paths and claims that have gone out of date.

### Order inside this RFC

The story files carry these dependencies in `deps`:

- `bare-raise-scan-throws-on-raise-inside-class-level-block` comes before `errinfo-exemption-is-keyed-by-package-not-class-path`.
- `test-compare-expand-same-file-registering-functions` comes before `test-compare-matches-loop-interpolated-describe-titles` and `test-compare-credits-interpolated-describes-in-shared-helpers`.
- `no-freeform-comments-drops-second-tag-of-one-line-jsdoc` comes before `no-freeform-comments-keeps-a-receipts-continuation-lines`.

### Work that active RFCs wait for

| Story here                                                        | Ready story that waits for it                                                                                                                             |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `writebook-enroll-in-parity-api` and `writebook-parity-app-in-ci` | RFC 0394's `writebook-adopts-app-parity`. `app-parity-guide`, `app-migration-per-level-ratchet` and `app-migration-exclusion-baseline` wait for that one. |
| `attribute-on-load-include-to-hook-target-class`                  | RFC 0394's `app-migration-readiness-boot-includes-from-the-extractor`                                                                                     |

### `app-comparison` (2)

Writebook, a whole Rails app, is held to the same checks as the packages.

- `writebook-enroll-in-parity-api`: `parity:api` compares writebook, calls and arguments included. Read.
- `writebook-parity-app-in-ci`: CI fails when writebook's counts drop. Read.

### `calls-and-receipts` (8)

The gates report a difference that is there, and ask for no receipt where there is none.

- `call-gate-misses-dropped-transform-keys-bang`: a dropped `transform_keys!` is reported. Ran.
- `call-gate-prepend-credit-proves-an-array-receiver`: an `unshift` no longer excuses a dropped `Module#prepend`. Ran.
- `call-arg-gate-drops-negated-constants`: `-Float::INFINITY` and `Float::INFINITY` compare as different arguments. Read.
- `optional-call-where-rails-calls-unconditionally-is-unmeasured`: a `?.()` where Rails calls plainly is reported. Read.
- `body-pins-cover-only-the-first-def-of-a-multiply-defined-name`: a pin covers every definition of a name, not just the first. Ran.
- `stale-tag-gate-blind-to-unharvested-declarations`: a receipt that covers nothing is reported as stale. Read.
- `written-receipt-deduped-behind-mixin-copy-escapes-gates`: a written receipt is judged even when a mixin copy of it exists. Read.
- `call-skeletons-drop-redis-manager-constructor`: the redis `Manager` constructor is compared like its siblings. Ran.

### `extraction-and-pairing` (6)

Each Ruby body is compared with the TypeScript body that ports it.

- `declare-class-property-is-not-extracted-as-bodyless`: a `declare` alone does not count as a port. Read.
- `ts-member-claim-resolves-by-rank-not-file-order`: the better match wins a contested member, not the first file. Read.
- `string-inflections-pair-with-inflector-bodies-through-the-file-override`: `String#titleize` is compared with its own body. Read.
- `extract-ts-api-credits-a-re-exported-module`: a module re-exported by name is found where it is exported. Read.
- `attribute-on-load-include-to-hook-target-class`: includes reach a class that its load hook names. Read.
- `inheritance-check-reads-a-const-get-superclass`: ember-cli-trails reads 18 of 18. Ran.

### `test-comparison` (10)

`parity:test` counts each test once, under its own describe.

- `parity-test-extracts-symbol-named-it-examples`: 26 nokogiri tests named with a Symbol are counted. Ran.
- `ruby-extractor-emits-mixin-tests-per-includer`: a shared test module is counted under each class that includes it. Read.
- `test-compare-counts-multi-statement-undescribed-rspec-examples`: nine ported omniauth-oauth2 examples stop reading as extra. Ran.
- `test-compare-credits-interpolated-describes-in-shared-helpers`: jwt reads 652 of 652. Ran.
- `test-compare-expand-same-file-registering-functions`: a helper called in two describes counts in both. Ran.
- `test-compare-matches-loop-interpolated-describe-titles`: a describe in a loop matches its Ruby context. Ran.
- `test-compare-resolves-a-loop-bound-describe-title`: `describe(name, ...)` in a loop keeps its name. Ran.
- `test-compare-splits-a-test-name-that-contains-its-path-separator`: a test name that contains `>` stays whole. Ran.
- `test-compare-rspec-context-and-top-level-constant-describe`: a top-level `describe SomeClass` is part of the path. Read.
- `ts-assertion-callee-matches-ruby-assertion-method`: both extractors agree on what an assertion is. Read.

### `local-tooling` (7)

Lint and the gates work in a local checkout, and do not pass or edit what they did not read.

- `promise-gate-fails-on-an-unparsed-file`: a file that does not parse fails the promise gate. Ran.
- `constructor-creates-no-promise-sees-sync-callbacks`: a promise dropped in a constructor's `forEach` is reported. Read.
- `errinfo-exemption-is-keyed-by-package-not-class-path`: an exemption covers the class it names, and no other. Read.
- `no-freeform-comments-drops-second-tag-of-one-line-jsdoc`: `eslint --fix` keeps a receipt that follows `@internal`. Ran.
- `no-freeform-comments-keeps-a-receipts-continuation-lines`: `eslint --fix` keeps the citation under a `PERMANENT-SKIP`. Ran.
- `bare-raise-scan-throws-on-raise-inside-class-level-block`: `pnpm lint` runs in a checkout with `vendor/` present. Ran.
- `manifest-staging-files-are-unique-per-process`: two parity commands can run at once. Read.

## Non-goals

- **New checks:** this RFC repairs the ones that exist.
- **Raising a package's parity:** a count may move because the count was wrong, not because more was ported.
- **Receipts on private declarations and literal constants:** three open stories in 0332-parity would let a receipt sit in more places. They change the rules for receipts and give no wrong answer today.
- **Speed of the comparison.**

## Alternatives considered

- **Take every open parity story:** several are design questions or reports that nobody reads. 33 is the size that was asked for, and these have the clearest wrong answers.
- **Fix the ports to suit the tools:** that is what the workarounds do now, and each one hides the next fault.

## Rollout

1. **Merge.** The finalizer assigns the number, and `tasks ingest` moves the 33 rows.
2. **Activate:** `tasks rfc-status <rfc> active`.
3. **Mark stories ready,** one cluster at a time: `tasks status-set <id> ready --from draft`. Skip these three. They were `ready` before the move, so they can be claimed once the RFC is active:
   - `call-gate-prepend-credit-proves-an-array-receiver`
   - `optional-call-where-rails-calls-unconditionally-is-unmeasured`
   - `string-inflections-pair-with-inflector-bodies-through-the-file-override`
4. **Phase 1**, the stories that active RFCs wait for. Do these before anything else:
   - `writebook-enroll-in-parity-api`
   - `writebook-parity-app-in-ci`
   - `attribute-on-load-include-to-hook-target-class`
5. **Phase 2**, the stories that affect every contributor or let faults through:
   - `bare-raise-scan-throws-on-raise-inside-class-level-block`
   - `no-freeform-comments-drops-second-tag-of-one-line-jsdoc`
   - `promise-gate-fails-on-an-unparsed-file`
   - `call-gate-misses-dropped-transform-keys-bang`
6. **Phase 3**, the story that others here wait for:
   - `test-compare-expand-same-file-registering-functions`
7. **Phase 4**, the other 21 stories under "Design", in any order. The 4 that wait for another story follow it:
   - `errinfo-exemption-is-keyed-by-package-not-class-path`
   - `test-compare-matches-loop-interpolated-describe-titles`
   - `test-compare-credits-interpolated-describes-in-shared-helpers`
   - `no-freeform-comments-keeps-a-receipts-continuation-lines`

The phases are a preference. Only `deps` holds a story back.

### Stories closed by the same check

These stay in their package RFCs, and are closed:

- `extra-surface-internal-marks-are-objects-in-three-packages`: done in trails#11918.
- `ruby-extractor-reads-defs-inside-conditionals`: done. connection-pool reads 43 of 43.
- `rails-error-manifest-class-level-block-raise` and `rails-error-manifest-rejects-the-bare-raise-in-json-encoding`: duplicates of `bare-raise-scan-throws-on-raise-inside-class-level-block`, which took over the criteria it lacked.

## Verification

| Measure                                                                         | Now      | Target   |
| ------------------------------------------------------------------------------- | -------- | -------- |
| Rows of the table under "Motivation" with the right answer, each held by a test | 0 of 11  | 11 of 11 |
| Stories closed by a code change whose test failed before it                     | none yet | all      |
| Stories open                                                                    | 33       | 0        |

## Open questions

None.

## Changelog

- 2027-01-01: initial RFC
