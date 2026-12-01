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
  - "solid-queue"
  - "solid-cache"
  - "solid-cable"
  - "mail"
  - "actionmailbox"
  - "actionmailer"
  - "net-smtp"
  - "marcel"
  - "mini-mime"
  - "activestorage"
  - "actiontext"
  - "image-processing"
  - "mini-magick"
  - "chunky-png"
  - "rqrcode-core"
  - "rqrcode"
  - "actioncable"
  - "activejob"
  - "vite-assets"
  - "turbo"
  - "stimulus"
  - "vite-trails"
  - "thor"
  - "chronic"
  - "jwt"
  - "rackup"
  - "trails-tsc"
  - "rack-cache"
  - "jbuilder"
  - "fugit"
  - "et-orbi"
  - "mysql2"
  - "browser-runtime"
  - "libxml-ruby"
  - "rack-cors"
  - "builder"
  - "tse-compiler"
  - "rack-proxy"
  - "listen"
  - "vitest-matchers"
  - "raabro"
  - "html-sanitizer"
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
code off its barrel. This RFC has one story per measured cost and one per
missing guard, plus a pass over the package's deviation backlog. It runs beside
`0154-ruby-compat-surfaced-deviations`, which stays the filing destination for
a surfaced deviation.

## Motivation

From the 2026-12-01 audit (trailmap
`ruby-compat-structure-cycles-perf-20261201T183959Z`), on trails `b93373ccb0`,
Node 26.13, against the built `dist`, outside vitest. Best of 5 runs; the loop
floor is about 4 ns. The target column is what the owning story commits to.

| Call                                          | ns      | Comparison                               | ns    | Target                                                  | Story                                                         |
| --------------------------------------------- | ------- | ---------------------------------------- | ----- | ------------------------------------------------------- | ------------------------------------------------------------- |
| `extend(obj, M)` on a fresh object            | 12,970  |                                          |       | no global flush                                         | `instance-extend-does-not-clear-the-global-method-cache`      |
| `rbObjDup(instance, 3 ivars)`                 | 3,297   | `Object.assign(Object.create(proto), o)` | 83    | under 1,000 for a six-field object, as its story states | `rb-obj-dup-copies-ivars-through-property-descriptors` (0154) |
| `rbFSend(arr, "first")`                       | 1,771   | `first(arr)`                             | 10    | under 100                                               | `array-sends-read-the-array-method-table-first`               |
| `upcase(str, [])`                             | 1,189   | `str.toUpperCase()`                      | 52    | under 100                                               | `string-case-mapping-ascii-fast-path`                         |
| `rbObjRespondTo(inst, m)` after a cache flush | 674     | warm                                     | 92    | flush not triggered by an instance `extend`             | `instance-extend-does-not-clear-the-global-method-cache`      |
| `rbFSend(arr, "size")`                        | 623     | `rbFSend(str, "size")`                   | 162   | under 200                                               | `array-sends-read-the-array-method-table-first`               |
| `rbFSend(inst, "title")`, a getter            | 397     | `rbFSend(inst, "foo", i)`, a method      | 52–68 | under 80                                                | `rb-f-send-caches-accessor-readers`                           |
| `rbObjIsKindOf(inst, A)`                      | 269     | `inst instanceof A`                      | 7     | under 60                                                | `class-of-and-equality-take-the-cheap-arm-first`              |
| `rbObjClass(inst)`                            | 129     |                                          |       | under 40                                                | `class-of-and-equality-take-the-cheap-arm-first`              |
| `rbEqual(obj, obj)` miss / `(str, str)` miss  | 96 / 35 | `===`                                    | 11    | under 50 / under 20                                     | `class-of-and-equality-take-the-cheap-arm-first`              |

RFC 0241 found ruby-compat at 13% of self time on the request path and landed
the first fixes (`respond-to-lookup-cache`, `ruby-compat-dispatch-overhead`).
These rows are what is left after them. They are microbenchmarks: this RFC does
not claim a request-path share for them, and re-measures one only where the
RFC 0241 rig is available.

Structure:

- `methodBoundp` and `sendInternal` (`packages/ruby-compat/lib/object.ts`) each
  walk the same receiver-type by method-name questions separately. Six open
  0154 stories are instances of the two disagreeing.
- The package's largest import cycle was 29 modules on 2026-10-13 (RFC 0192)
  and is 34 now; `@blazetrails/ruby-compat/range` went from 54 loaded modules
  to 75. `scripts/boot-graph` gates only the app-boot count, which is 211 of
  212 modules and cannot move.
- 627 files in 42 packages import the bare specifier at run time. A lint
  autofix (`eslint/no-node-builtins.mjs`) writes new ones.
- 0154 held 313 open stories on 2026-12-01, 294 of them `draft` and one in
  `tasks ready`. About 230 have not been checked against the source.

## Design

### Dispatch

- `ruby-compat-dispatch-bench-is-checked-in` first: every figure in this RFC is
  reproduced by one script, and each story below pastes its before and after.
- Fast paths: `rb-f-send-caches-accessor-readers`,
  `array-sends-read-the-array-method-table-first`,
  `instance-extend-does-not-clear-the-global-method-cache`,
  `class-of-and-equality-take-the-cheap-arm-first`,
  `string-case-mapping-ascii-fast-path`.
- Unification, after the three fast paths that change what the lookup reads: `rb-f-send-caches-accessor-readers` and `array-sends-read-the-array-method-table-first` (the entries it finds) and `instance-extend-does-not-clear-the-global-method-cache` (when its caches are invalidated). These are `deps` of `respond-to-resolves-through-one-method-entry-lookup`, which `send-resolves-through-the-same-method-entry-lookup` follows. `class-of-and-equality-take-the-cheap-arm-first` and `string-case-mapping-ascii-fast-path` touch neither and can land in any order.

Every story keeps MRI's observable behaviour and its `vendor/ruby` citation; it
changes the order of tests or the representation only. None adds a name
`rbFSend` answers (CLAUDE.md § "A dispatch by name is spelled directly"). A
measured hot-path arm carries `@perf <measurement> — PERMANENT`.

### Guards

- `boot-graph-ratchets-largest-cycle-and-subpath-closures`
- `no-node-builtins-autofix-imports-by-subpath`
- `restrict-bare-ruby-compat-import-in-package-lib`, then the five
  `barrel-migration-*` stories (`solid`, `mail`, `storage-and-text`,
  `cable-job-and-frontend`, `tail`), 627 files between them.

### Backlog

Five `triage-deviation-drafts-*` stories (`a-ex`, `ex-mo`, `mo-rb-mod`,
`rb-obj-ru`, `ru-z`), each a slug range of 0154's open stories. No trails code.

### Stories to rehome in after merge

These open 0154 stories belong to this campaign. `tasks rehome` keeps their ids, so `CONVERGEABLE <story-id>` receipts in code still resolve. All declare packages this README lists. This PR does not edit them. When each cost story is rehomed, `tasks set-deps <id> --add ruby-compat-dispatch-bench-is-checked-in` gives it the bench as a dependency, and its row is added to the bench if it has none.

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
  send. Moving files does not shrink it, and RFC 0192 listed breaking it as a
  non-goal for the same reason. This RFC holds its size; it does not cut it.
- **Scoring ruby-compat with `parity:api`.** 71 files (16,434 LOC) port Ruby
  source that is already vendored, but the package README rules enrollment out.
  That is an operator ruling, and a separate RFC if the answer is yes.
- **A layout rule tying a TS file to the MRI file it cites.** Same: a ruling
  first.
- **Deleting the `Module` carrier.** The
  `finish-deleting-the-ruby-compat-module-carrier` RFC.
- **Module-body load time.** A cold import of `object.js` spends 1.6 ms in
  `object.js` and the rest in Node's per-file loader. There is nothing to tune
  inside module bodies.
- **Deciding what moves a 0154 story from `draft` to `ready`.** The triage
  stories report it; the operator decides.

## Alternatives considered

- **File these into 0154.** One of its 313 open stories is in `tasks ready`. A
  measured campaign filed there would not be scheduled.
- **Reopen RFC 0241.** It is closed and its subject is the whole request path.
- **Reopen RFC 0192 for the barrel.** It is closed; its tooling is reused, and
  its one unmet criterion is carried by the `barrel-migration-*` stories.
- **Split `object.ts` first.** It does not change what loads or what a call
  costs, and the unified lookup decides where dispatch lives.

## Rollout

1. `ruby-compat-dispatch-bench-is-checked-in`,
   `no-node-builtins-autofix-imports-by-subpath`,
   `boot-graph-ratchets-largest-cycle-and-subpath-closures`, and the five
   `triage-deviation-drafts-*` stories: independent of everything else.
2. `rb-f-send-caches-accessor-readers`,
   `array-sends-read-the-array-method-table-first`,
   `class-of-and-equality-take-the-cheap-arm-first`,
   `string-case-mapping-ascii-fast-path`,
   `instance-extend-does-not-clear-the-global-method-cache`: after the bench.
3. Rehome the 0154 stories listed above.
4. `respond-to-resolves-through-one-method-entry-lookup`, then
   `send-resolves-through-the-same-method-entry-lookup`.
5. `restrict-bare-ruby-compat-import-in-package-lib`, then
   `barrel-migration-solid`, `barrel-migration-mail`,
   `barrel-migration-storage-and-text`,
   `barrel-migration-cable-job-and-frontend`, `barrel-migration-tail`.

## Verification

- Each row of the Motivation table reaches its Target column, measured by `scripts/bench/ruby-compat-dispatch.mts`. The `rbObjDup` row's target is the one its own story sets (a plain six-field object dups in under 1 µs); the bench carries that case so the row is measured the same way once the story is rehomed.
- `methodBoundp` and `sendInternal` hold no receiver-type ladder: both call one
  lookup function.
- `scripts/boot-graph` fails on a rise of the largest cycle (34) or of the
  module count loaded by `/range`, `/rb-equal` or `/hash` (75 each).
- `git grep -l 'from "@blazetrails/ruby-compat"' -- 'packages/*/lib'` reaches 0
  files, from 627.
- Every one of the 313 stories open in 0154 on 2026-12-01 has a recorded
  verdict.

## Open questions

None. The rulings named under Non-goals are out of scope by design, and no
story here waits on them.

## Changelog

- 2026-12-01: initial RFC
