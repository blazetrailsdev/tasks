---
title: "Flip the assertion-mismatch gate from ratchet to hard zero"
status: blocked
updated: 2026-09-29
rfc: "0123-blocked-convergence-holding"
cluster: enforcement
packages:
  - "parity"
  - "activerecord"
  - "activesupport"
deps:
  - "widen-assertion-report-packages-and-seed-mark"
  - "size-and-file-assertion-work-for-widened-packages"
  - "assertions-associations-and-eager"
  - "assertions-attribute-methods-test"
  - "assertions-autosave-association"
  - "assertions-base-test"
  - "assertions-belongs-to-has-one-inverse"
  - "assertions-calculations-test"
  - "assertions-database-tasks-and-schema-dumper"
  - "assertions-enum-dirty-strict-loading"
  - "assertions-finder-test"
  - "assertions-habtm-and-nested-through"
  - "assertions-has-many-associations"
  - "assertions-has-many-through-cluster"
  - "assertions-migration-cluster"
  - "assertions-persistence-and-nested-attributes"
  - "assertions-postgresql-geometric-array-and-adapter"
  - "assertions-postgresql-range-and-schema"
  - "assertions-reflection-primary-keys-multiparameter"
  - "assertions-relations-test"
  - "assertions-scoping-relation-batches-insert-all"
  - "assertions-sqlite3-adapter"
  - "assertions-tail-adapters-1"
  - "assertions-tail-adapters-2"
  - "assertions-tail-adapters-3a"
  - "assertions-tail-adapters-3b"
  - "assertions-tail-adapters-3c"
  - "assertions-tail-associations-1"
  - "assertions-tail-root-1"
  - "assertions-tail-root-2"
  - "assertions-tail-root-3"
  - "assertions-tail-root-4"
  - "assertions-tail-root-5a"
  - "assertions-tail-root-5b"
  - "assertions-tail-root-5c"
  - "assertions-tail-root-6a"
  - "assertions-tail-root-6b"
  - "assertions-transactions-locking-and-pool"
  - "assertions-validations-and-encryption"
  - "assertions-activesupport-date-time-ext"
  - "assertions-activesupport-duration-remainder"
  - "assertions-activesupport-hash-cluster-remainder"
  - "assertions-activesupport-logging-tail"
  - "assertions-activesupport-module-class-remainder"
  - "assertions-activesupport-string-ext-multibyte-safe-buffer"
  - "assertions-activesupport-time-ext"
  - "assertions-activesupport-time-with-zone-test"
  - "assertions-activesupport-time-zone-test"
  - "assertions-associations-test"
  - "assertions-date-parse-unported-parsers"
  - "assertions-globalid-locator"
  - "assertions-migration-constraint-files"
  - "assertions-migration-test-file"
  - "assertions-activesupport-time-with-zone-structural-remainder"
  - "assertions-activesupport-time-ext-source-remainder"
  - "assertions-activesupport-module-class-third-pass"
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Re-verified 2026-09-23: the previous reason is stale — all 20 listed 0132 burndown stories are now done/closed, and RFC 0132 itself is 169 done / 19 closed / 0 open. The gate's enrolled closure is NOT at 0/0/0 though: pnpm parity:test:assertions reads activerecord 0 count / 5 kind / 2 value and activesupport 1 / 3 / 0 (activemodel, arel, date, globalid, i18n, did-you-mean, rack-session, rack-test, ruby-compat are 0/0/0). The 11 live counters, each with its file:\n(1) activerecord associations/has_many_associations_test.rb — 4 kind: 'calling empty with counter cache', 'calling empty on an association that has not been loaded performs a query', 'calling empty on an association that has been loaded does not performs query' all swap Rails empty/notEmpty for equal; 'association proxy transaction method starts transaction in association class' has a trails notNil against an unmapped Rails assert_called.\n(2) activerecord fixtures_test.rb — 1 kind: 'reloading fixtures through accessor methods', equal 2 vs 3 against an unmapped assert_called.\n(3) activerecord inheritance_test.rb — 1 value: 'new with ar base' expects 'Base is an abstract class and cannot be instantiated.' where Rails says 'ActiveRecord::Base is ...'. Straight message-string fidelity fix.\n(4) activerecord encryption/encryptable_record_test.rb — 1 value: 'forced encoding for deterministic attributes will replace invalid characters' expects 'Hello ??' vs Rails 'Hello \\uFFFD\\uFFFD'. This is the binary-String half of assertions-uniqueness-singleton-and-forced-encoding-residue and is genuinely language-blocked.\n(5) activesupport core_ext/string_ext_test.rb — 1 count + 1 kind: 'string to datetime', 5 vs 3 assertions (equal 4 vs 2).\n(6) activesupport multibyte_chars_test.rb — 1 kind: 'tidy bytes should tidy bytes', equal 9 vs 11 against an unmapped assert_equal_codepoints.\n(7) activesupport cache/serializer_with_fallback_test.rb — 1 kind: ' serializer logs unrecognized payloads', equal 0 vs 2 against an unmapped assert_logs.\nThree of these (assert_called x2, assert_equal_codepoints, assert_logs) are the trails-assert-helper-counts-as-one-unmapped-assertion class and may be comparer work rather than test work. Unblock when those 11 reach 0. Note the sequencing in tighten-assertion-mark-after-0132's prose is inverted relative to value: that story is now ready and should land FIRST, since reseeding drops 5914 counters of unenforced slack to ~11 and restores enforcement on ground 0132 already converged, without waiting on hard zero."
closed-reason: null
---

## Context

Assertion mismatches only ratchet today: `packages/parity/lib/test-compare/assertion-ratchet.ts` fails a package whose count, kind or value mismatches grow past main's, so debt can come back as fast as it was burned and then sit there. Gate mismatches already went the rest of the way: `enforceGateZero` (`packages/parity/lib/test-compare/compare.ts:109`, over `GATE_ENFORCED_PACKAGES` at `:101`) exits non-zero with no baseline. This story does the same for the three assertion axes.

Read on 2026-12-14 from main's CI artifact for trails#11443 (`convention-comparison.json`): every compared package is at 0 count / 0 kind / 0 value except two, with one test each.

- `actiondispatch` 1 / 1 / 0: "logs exception causes" in `DebugExceptionsTest`, 13 assertions against Rails' 8.
- `rack` 1 / 1 / 0: "notice environment errors", 78 assertions against Rack's 88.

The value mismatches the old blocker note listed are gone. This story does the flip. `price-assertion-ratchet-hard-gate-promotion` (RFC 0127) only asks whether a flip is affordable, and the numbers above answer it.

## Acceptance criteria

- `pnpm parity:test --check` fails when an enforced package reports a non-zero assertion-count, assertion-kind or assertion-value mismatch, with no base artifact to absorb it.
- The enforced package set is explicit and named in code, as `GATE_ENFORCED_PACKAGES` is. It holds every compared package that reads 0/0/0 when the PR is written.
- A package left out of the set stays under the ratchet in `assertion-ratchet.ts`. `actiondispatch` and `rack` are left out only if their one test is still open, and each then has a story for it.
- A test shows a single new mismatch in an enforced package failing the check.
- CONTRIBUTING.md § "Assertion-mismatch ratchet" says which packages are at hard zero.
