---
rfc: "0000-ruby-compat-dispatch-cost-and-structure-guards"
title: "ruby-compat dispatch cost and structure guards"
status: draft
created: 2026-12-01
updated: 2026-12-01
owner: "@deanmarano"
packages:
  - "ruby-compat"
  - "activerecord"
  - "activemodel"
  - "activesupport"
  - "arel"
  - "rack"
  - "scripts"
clusters:
  - dispatch
  - guards
  - backlog
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — ruby-compat dispatch cost and structure guards

## Summary

ruby-compat's `send` and `respond_to?` are two hand-synced if-chains with a few
measured slow arms, one `extend()` call empties every dispatch cache in the
process, and nothing holds the size of the package's import cycle or keeps new
code off its barrel. This RFC collects one story per measured cost and one per
missing guard. It runs beside the ruby-compat deviations bucket, which stays
the filing destination for a surfaced deviation.

## Motivation

From the 2026-12-01 audit (trailmap
`ruby-compat-structure-cycles-perf-20261201T183959Z`), on trails `b93373ccb0`,
Node 26.13, against the built `dist`, outside vitest. Best of 5 runs; the loop
floor is about 4 ns.

| Call                                          | ns      | Comparison                               | ns    |
| --------------------------------------------- | ------- | ---------------------------------------- | ----- |
| `extend(obj, M)` on a fresh object            | 12,970  |                                          |       |
| `rbObjDup(instance, 3 ivars)`                 | 3,297   | `Object.assign(Object.create(proto), o)` | 83    |
| `rbFSend(arr, "first")`                       | 1,771   | `first(arr)`                             | 10    |
| `upcase(str, [])`                             | 1,189   | `str.toUpperCase()`                      | 52    |
| `rbObjRespondTo(inst, m)` after a cache flush | 674     | warm                                     | 92    |
| `rbFSend(arr, "size")`                        | 623     | `rbFSend(str, "size")`                   | 162   |
| `rbFSend(inst, "title")`, a getter            | 397     | `rbFSend(inst, "foo", i)`, a method      | 52–68 |
| `rbObjIsKindOf(inst, A)`                      | 269     | `inst instanceof A`                      | 7     |
| `rbObjClass(inst)`                            | 129     |                                          |       |
| `rbEqual(obj, obj)` miss / `(str, str)` miss  | 96 / 35 | `===`                                    | 11    |

RFC 0241 found ruby-compat at 13% of self time on the request path and landed
the first fixes (`respond-to-lookup-cache`, `ruby-compat-dispatch-overhead`).
These rows are what is left after them.

Structure:

- `methodBoundp` and `sendInternal` (`packages/ruby-compat/lib/object.ts`) each
  walk the same receiver-type by method-name questions separately. Six open
  deviation stories are instances of the two disagreeing.
- The package's largest import cycle was 29 modules on 2026-10-13 (RFC 0192)
  and is 34 now; `@blazetrails/ruby-compat/range` went from 54 loaded modules
  to 75. `scripts/boot-graph` gates only the app-boot count, which is 211 of
  212 modules and cannot move.
- 627 files in 42 packages import the bare specifier at run time. A lint
  autofix (`eslint/no-node-builtins.mjs`) writes new ones.
- The deviations bucket holds about 325 open stories, over 300 of them `draft` and
  one in `tasks ready`; about 250 have not been checked against the source.

## Design

One story per row or guard, each with its own before and after figure.

### Dispatch

Fast paths first, then the unification, so the unified lookup is written
against settled behaviour:

- `rb-f-send-caches-accessor-readers`
- `array-sends-read-the-array-method-table-first`
- `instance-extend-does-not-clear-the-global-method-cache`
- `class-of-and-equality-take-the-cheap-arm-first`
- `string-case-mapping-ascii-fast-path`
- `one-method-table-lookup-for-respond-to-and-send`

Every one keeps MRI's observable behaviour and its `vendor/ruby` citation; it
changes order of tests or representation only. A measured hot-path arm carries
`@perf <measurement> — PERMANENT`.

### Guards

- `boot-graph-ratchets-largest-cycle-and-subpath-closures`
- `no-node-builtins-autofix-imports-by-subpath`
- `restrict-bare-ruby-compat-import-in-package-lib`

### Backlog

- `triage-remaining-ruby-compat-deviation-drafts-against-source`

### Stories to rehome in after merge

These open stories in the ruby-compat deviations RFC belong to this campaign.
`tasks rehome` keeps their ids, so `CONVERGEABLE <story-id>` receipts in code
still resolve.

- Cost: `rb-obj-dup-copies-ivars-through-property-descriptors`,
  `rbobjclone-builtin-internal-slot-allocation`,
  `rb-f-send-cost-on-arel-visit-hot-path`,
  `method-owner-lookup-cost-on-scope-attributes`,
  `record-load-skips-basic-obj-respond-to-per-record`,
  `hash-block-marker-and-own-method-probe-cost-a-quarter-of-attribute-reads`,
  `attribute-reads-pay-basic-obj-respond-to-and-call-super`,
  `string-scanner-scan-copies-the-rest-of-the-string-per-call`.
- The two ladders disagreeing: `core-method-tables-answer-respond-to-and-send-alike`,
  `rb-f-send-dispatches-the-names-respond-to-binds-for-core-receivers`,
  `string-instance-answers-the-string-method-table`,
  `data-field-answers-reader-send-but-not-writer`,
  `respond-to-to-str-on-string-primitive-has-no-callable`,
  `range-each-is-not-ported-so-respond-to-and-send-miss-it`,
  `ruby-compat-class-test-reads-one-predicate`,
  `undefined-method-messages-use-name-err-mesg-receiver`.

## Non-goals

- **Breaking the 34-module cycle.** A function-level walk of `object.ts` shows
  it is mostly inherent: `rbObjClass` returns the `Hash` class, class naming
  reaches `rbInspect` through `rbModToS`'s singleton arm, and `rbInspect` is a
  send. Moving files does not shrink it. This RFC holds its size; it does not
  cut it.
- **Scoring ruby-compat with `parity:api`.** 71 files (16,434 LOC) port Ruby
  source that is already vendored, but the package README rules enrollment out.
  That is an operator ruling, and a separate RFC if the answer is yes.
- **A layout rule tying a TS file to the MRI file it cites.** Same: a ruling
  first.
- **Deleting the `Module` carrier.** The `finish-deleting-the-ruby-compat-module-carrier`
  RFC.
- **Module-body load time.** A cold import of `object.js` spends 1.6 ms in
  `object.js` and the rest in Node's per-file loader. There is nothing to tune
  inside module bodies.

## Alternatives considered

- **File these into the deviations bucket.** One of its roughly 325 open stories is in
  `tasks ready`. A measured campaign filed there would not be scheduled.
- **Reopen RFC 0241.** Its harness is reused here, but it is closed and its
  subject is the whole request path, not this package's dispatch.
- **Split `object.ts` first.** It does not change what loads or what a call
  costs, and the unified lookup decides where dispatch lives.

## Rollout

1. `rb-f-send-caches-accessor-readers`,
   `array-sends-read-the-array-method-table-first`,
   `class-of-and-equality-take-the-cheap-arm-first`,
   `string-case-mapping-ascii-fast-path`,
   `no-node-builtins-autofix-imports-by-subpath`,
   `boot-graph-ratchets-largest-cycle-and-subpath-closures`: independent.
2. `instance-extend-does-not-clear-the-global-method-cache`: measure in the
   RFC 0241 harness first.
3. Rehome the stories listed above; `rb-obj-dup-copies-ivars-through-property-descriptors`
   is the largest single ratio and needs no other story.
4. `one-method-table-lookup-for-respond-to-and-send`, then close the ladder
   stories it converges.
5. `restrict-bare-ruby-compat-import-in-package-lib` and the per-package
   migrations it files.
6. `triage-remaining-ruby-compat-deviation-drafts-against-source`, any time.

## Verification

- Each dispatch story's row in the table above reaches the figure its
  acceptance criteria name, re-measured with the same bench.
- ruby-compat's share of busy CPU in the RFC 0241 slim harness is re-measured
  after phase 4 and recorded here.
- `scripts/boot-graph` fails on a rise of the largest cycle or of the three
  subpath closures.
- `git grep -l 'from "@blazetrails/ruby-compat"' -- 'packages/*/lib'` reaches 0
  files, from 627.
- Every open story in the deviations bucket has a recorded verdict.

## Open questions

None. The two rulings named under Non-goals are out of scope by design.

## Changelog

- 2026-12-01: initial RFC
