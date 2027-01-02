---
title: "parity: a body pin covers only the first def of a name a Ruby file defines more than once"
status: claimed
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: calls-and-receipts
packages: ["parity", "activerecord"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

A body pin is keyed by `(package, rubyFile, rubyName)` (`packages/parity/lib/api-compare/body-pins.ts`, `keyOf`), and
`compare.ts` feeds it a first-sighting digest per name (`rubyBodyDigestByName`, the
"First-sighting Ruby body digest per name" map; `currentDigests` in `body-pins.ts` then collapses
duplicate records to the first). A Ruby file that defines one name in several classes or modules
therefore gets ONE pin, digesting only the def `compare.ts` visits first. That need not be the first in
the file (see `core.rb` below), so the re-key must match an existing pin to its owner by digest, not by
position. Upstream drift in any other def is invisible to `pnpm parity:api:pins`.

`vendor/rails/v8.1.4.1/activerecord/lib/active_record/migration/compatibility.rb` is the worst case
(found on trails#8756): `add_column` is defined at `:124` (V7_0), `:201` (V6_1) and `:406` (V5_0),
and the one pin (`1f8f45959c0c57ee`) is the V7_0 body. Likewise `change_column` x3, `create_table` x3,
`add_reference` x4, `column` x4, `references` x4, `change` x2, `timestamps` x2, `add_timestamps` x2,
`raise_on_if_exist_options` x6, `compatible_table_definition` x7. The file has 35 pins for 65 defs in
Rails 8.1.4.1.

`core.rb` is a second case (found on trails#12007). `Core#pretty_print` (`core.rb:801`, digest
`ff237d57795a662f`) and `InspectionMask#pretty_print` (`core.rb:862`, digest `0d5572901f7fa326`) share
one key, and the `core.rb` pin holds the later one. `Core#pretty_print` was covered only by a duplicate
`base.rb` row, which that PR removed when `prettyPrint` became an interface method, so no pin covers it
now.

`compare.ts` already keeps a second population keyed by (declaring class, name) for skeletons
(`rubySkeletonByOwnerName`), because "one Ruby FILE can declare a name twice, and first-sighting
keying then hands the first one's body to BOTH matched pairs". Body digests have no such keying.

## Acceptance criteria

- [ ] `output/body-hashes.json` carries one record per (rubyFile, declaring class/module, rubyName),
      and `body-pins.json` keys on the same grain, so every def of a multiply-defined name is pinned
      and drift-checked on its own.
- [ ] Existing single-def pins keep their digest and `reason` across the re-key (no drift, no mass
      rewrite beyond the added owner field).
- [ ] `migration/compatibility.rb` pins every def (65 in Rails 8.1.4.1), each with `reason`
      `activerecord-verify-and-pin-migration-compatibility` (the 8.0.2 bodies were verified by hand on trails#8756; read any that changed since).
- [ ] `core.rb` pins both `pretty_print` bodies, `Core`'s and `InspectionMask`'s.
- [ ] `packages/parity/test/api-compare/body-pins.test.ts` covers a file defining one name in two classes with
      different bodies: drift in the second is reported.

## Verification

```bash
API_COMPARE_FORCE=1 pnpm parity:api && pnpm parity:api:pins
pnpm vitest run packages/parity/test/api-compare/body-pins.test.ts
```

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`packages/activerecord/parity/body-pins.json` has 35 rows for `migration/compatibility.rb`, which has 65 `def`s.
