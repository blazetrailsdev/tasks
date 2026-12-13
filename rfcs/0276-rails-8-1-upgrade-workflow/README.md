---
rfc: "0276-rails-8-1-upgrade-workflow"
title: "Rails 8.1 upgrade: v8.0.5.2 to v8.1.4.1 by RFC 0191's procedure, the dependent sources the 8.1 lock moves, and the version scheme"
status: active
created: 2026-12-04
updated: 2026-12-06
owner: "@deanmarano"
packages:
  - "parity"
  - "arel"
  - "activemodel"
  - "activerecord"
  - "activesupport"
  - "actionpack"
  - "actionview"
  - "activejob"
  - "trailties"
  - "actioncable"
  - "actionmailer"
  - "activestorage"
  - "actionmailbox"
  - "actiontext"
clusters:
  - entry
  - flip
  - post-flip
  - close
related-rfcs:
  - "0191-rails-8-0-5-1-upgrade-workflow"
  - "0159-versioned-vendor-layout"
  - "0100-package-size-and-publish-shape"
priority: 2
---

# RFC 0276 — Rails 8.1 upgrade workflow

## Summary

Move trails' Rails source of truth from `v8.0.5.2` to `v8.1.4.1`
(`3f290b759c8e2ffe7c257951b1255740751355e4`, the dereferenced commit of the
annotated tag `40179933e3c8…`; the highest `v8.1*` tag on 2026-12-04, no
`v8.2*` tag exists). The procedure is RFC 0191's, unchanged except where its
retrospective corrects it, and is not restated: one flip PR that seeds the bump
ledger, the `rails-8.0.5.2` tag on its parent, generated burn-down stories,
and a close-out once the ledger is empty. This RFC carries what is new for
8.1: the size of the bump, its own flip, tag, generate, re-read and close
stories, the dependent-source bumps the 8.1 lock and gemspecs move, and the
two questions RFC 0191 deferred here, the version scheme and the release
timing.

## Motivation

8.0.x security support ended on 2026-11-07, so `v8.0.5.2` is that line's last
release. Every later Rails security fix lands on 8.1 or above. RFC 0191 § 8
measured `v8.0.2` → `v8.1.4` at 728 DRIFT and 125 STALE pins in 288 files with
thirteen gates red. This RFC re-measures from the `v8.0.5.2` base. The base
does not shrink it: 8.1.4.1 adds its own 21 GHSAs, and the pins grew
since, so § 2 measures 825 / 156 in 347 files.

## Design

### 1. Procedure

RFC 0191 § 3 and § 7 and trails' `vendor/README.md` § "Upgrading a source
(bumping `ref`)", with the corrections in RFC 0191's Retrospective:

- Force a fresh `parity:api --calls` before the dry run (a stale cached Ruby
  manifest aborts its active pass).
- Run `pnpm parity:test -- --missing` at the new ref before
  `parity:bump:stories`, so every upstream-added test is named.
- At the flip, also run the models comparison, the AR-closure test manifest
  guard and the class-path table gate, which the dry run does not cover and
  which went red at the 8.0.5.2 flip.

### 2. The size of the upgrade

All numbers are `v8.0.5.2` → `v8.1.4.1`. The source, test and ledger tables
were measured 2026-12-04, and the entry re-run on 2026-12-07 (trails#11245,
report `rails-v8.0.5.2-v8.1.4.1.2026-12-07.json`) reproduced them exactly; the
gate table is the 2026-12-07 run's. Originally measured by
`pnpm parity:bump:dry-run --source rails --ref v8.1.4.1` from trails
at `936aff5f34`, `main` `b4435e3183` plus this bundle's tooling fixes (report
`vendor/rails/bump-ledger/reports/rails-v8.0.5.2-v8.1.4.1.2026-12-04.json`,
committed by trails' `write-the-retrospective-and-scope-the-rails-8-1-upgrade`
PR). Tracked files were byte-identical after the run.

**Ruby source and body pins:**

| Package                   | Files changed | +lines | -lines | Pins DRIFT | Pins STALE | Ruby files with either | Unpinned pairs that change | Methods before | Methods after |
| ------------------------- | ------------- | ------ | ------ | ---------- | ---------- | ---------------------- | -------------------------- | -------------- | ------------- |
| arel                      | 12            | 138    | 63     | 26         | 3          | 17                     | 0                          | 1058/1058      | 1059/1059     |
| activerecord              | 156           | 3752   | 1708   | 358        | 70         | 121                    | 0                          | 6979/6979      | 6906/7131     |
| activerecord-test-support | 5             | 136    | 3      | 4          | 0          | 4                      | 0                          | 43/58          | 43/71         |
| activemodel               | 32            | 406    | 84     | 19         | 2          | 11                     | 0                          | 821/821        | 828/857       |
| activesupport             | 106           | 2656   | 633    | 111        | 25         | 54                     | 0                          | 2375/2375      | 2366/2511     |
| actiondispatch            | 57            | 1322   | 595    | 89         | 14         | 32                     | 0                          | 1816/1816      | 1796/1848     |
| actioncontroller          | 23            | 448    | 99     | 25         | 2          | 15                     | 0                          | 859/859        | 845/903       |
| abstractcontroller        | 5             | 29     | 11     | 0          | 0          | 0                      | 0                          | 178/178        | 158/164       |
| actionpackversion         | 1             | 3      | 3      | 0          | 0          | 0                      | 0                          | 2/2            | 2/2           |
| actionview                | 36            | 495    | 177    | 67         | 0          | 27                     | 0                          | 3077/3077      | 3087/3132     |
| actioncable               | 13            | 49     | 22     | 5          | 0          | 5                      | 0                          | 497/497        | 497/499       |
| activejob                 | 38            | 1270   | 321    | 24         | 4          | 13                     | 0                          | 370/370        | 372/477       |
| actionmailer              | 10            | 66     | 28     | 1          | 0          | 1                      | 0                          | 229/229        | 232/241       |
| activestorage             | 27            | 321    | 307    | 10         | 23         | 10                     | 0                          | 721/721        | 715/726       |
| actionmailbox             | 3             | 8      | 4      | 0          | 0          | 0                      | 0                          | 177/177        | 177/178       |
| actiontext                | 7             | 93     | 42     | 14         | 2          | 5                      | 0                          | 253/253        | 251/258       |
| trailties                 | 107           | 1175   | 427    | 72         | 11         | 32                     | 0                          | 1784/1787      | 1767/1802     |

Totals: 638 files changed (+12,367 / -4,527), 825 DRIFT and 156 STALE pins in
347 Ruby files. RFC 0191 § 8 measured 728 / 125 in 288 files from `v8.0.2` to
`v8.1.4`; the `v8.0.5.2` base does not shrink it, because 8.1.4.1 adds its
own 21 GHSAs and pins grew since (activerecord alone has 358 / 70).

**Tests:**

| Package            | Tests v8.0.5.2 | Tests v8.1.4.1 | Added | Removed | Changed in place | Moved |
| ------------------ | -------------- | -------------- | ----- | ------- | ---------------- | ----- |
| arel               | 730            | 728            | 1     | 3       | 0                | 187   |
| activerecord       | 9183           | 9654           | 514   | 43      | 60               | 0     |
| activemodel        | 1043           | 1064           | 21    | 0       | 2                | 0     |
| activesupport      | 4273           | 4509           | 263   | 27      | 31               | 0     |
| actiondispatch     | 1687           | 1758           | 86    | 15      | 14               | 0     |
| actioncontroller   | 1962           | 2031           | 73    | 4       | 13               | 0     |
| abstractcontroller | 52             | 52             | 0     | 0       | 0                | 0     |
| actionview         | 2613           | 2684           | 74    | 3       | 6                | 0     |
| actioncable        | 218            | 222            | 5     | 1       | 7                | 0     |
| activejob          | 421            | 488            | 70    | 3       | 13               | 0     |
| actionmailer       | 255            | 268            | 13    | 0       | 4                | 0     |
| activestorage      | 568            | 592            | 37    | 13      | 4                | 0     |
| actionmailbox      | 107            | 108            | 1     | 0       | 1                | 0     |
| actiontext         | 117            | 126            | 9     | 0       | 22               | 0     |
| trailties          | 2438           | 2546           | 118   | 10      | 65               | 0     |

Totals: 25,667 → 26,830 tests, 1,285 added, 122 removed, 242 changed in place
and 187 moved, all of them arel's describe rename. activerecord-test-support
and actionpackversion have no test tree, so they have no row.

**Ledger seed:** 992 pair rows (825 drift, 156 removed, 11 signature or
constant) and 198 test rows, four times RFC 0191's 257 + 30.

**Gates.** Without a ledger, 14 of 27 steps go red on the candidate; every
call-derived gate is measured. Each red gets one disposition and an owner:

| Gate                                     | Candidate, seed ledgered              | Why                                                                                                                                                                                   | Owner                                                        |
| ---------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Body-pins                                | green                                 | 825 DRIFT / 156 STALE all ledgered                                                                                                                                                    | flip                                                         |
| Ruby-compat call                         | green                                 | 2 new rows, both ledgered                                                                                                                                                             | flip                                                         |
| Call-mismatches                          | red, 94 new rows                      | 86 attributed (77 drift, 1 unpinned changed, 8 file seed), 5 stale `@missingRailsCall` tags; `to_time_preserves_timezone` (`active-support.ts`) is on a pair the ledger does not hold | tooling story for the ledgered skip; the flip fixes the rest |
| Call-argument                            | red, 56 new rows + 27 naming failures | 86 artifact rows (81 drift, 4 file seed, 1 unattributed: `broadcast_to` in `channel/broadcasting.ts`)                                                                                 | tooling story; the flip fixes the unattributed row           |
| Missing-throw arm                        | red                                   | 5 stale `@inventedArm` receipts                                                                                                                                                       | flip                                                         |
| Arm-parity report, returns-block         | green                                 | 18 new skeleton rows (17 drift, 1 unattributed: `core.ts` `deserialize`), report-only                                                                                                 | flip                                                         |
| Receipt audit (activerecord)             | red                                   | skipped 0 rows on a ledgered pair                                                                                                                                                     | tooling story for the skip                                   |
| Extra-surface ratchet                    | red, 127 new rows                     | 122 sit on a seeded file the ledger's skip does not cover; 5 unattributed (`vitest-reporter.ts` `results`, `AzureStorageService`, `Timezones`, `performAllLater`, `Translation`)      | tooling story for the 122; the flip fixes the 5              |
| Parameter-name (28), block-parameter (9) | red                                   | the ledgered pass skipped 0 rows where 24 and 7 are on drift pairs; 3 are on pairs the ledger does not hold (`read_attribute_for_validation`; `with` in `base.ts`, `querying.ts`)     | tooling story for the skip; the flip fixes the 3             |
| Test comparison, assertion-mismatch      | red                                   | 1 mismatch skipped against 198 test rows: new rows on tests the ledger names are not yet scoped                                                                                       | tooling story                                                |
| Exports ratchet                          | red (no ledger arm)                   | one mark above the measurement                                                                                                                                                        | flip                                                         |
| Inlined-from staleness                   | red (no ledger arm)                   | `NormalizedValueType`'s `@inlinedFrom` (below); `inlined:fix` re-cites 49 files                                                                                                       | flip                                                         |
| Class-path table                         | red (no ledger arm)                   | two generated tables lose their classes (AzureStorageService, the test-unit plugin generator)                                                                                         | flip                                                         |
| Every other step                         | green                                 |                                                                                                                                                                                       |                                                              |

So the flip is not asked to absorb gates the ledger should scope: a tooling
story makes the ledgered pass green except for the off-ledger rows named above,
and the entry re-run proves it before the flip starts.

**The unfounded `@inlinedFrom`.** 8.1 moves `NormalizedValueType` to
`activemodel/lib/active_model/attributes/normalization.rb`, so the tag on its
constructor in `packages/activerecord/lib/normalization.ts`
(`SerializeCastValue#initialize`, `serialize_cast_value.rb:41-44` at
`v8.0.5.2`) pairs no Rails `initialize` on the candidate. The dry run's
candidate pass now reports it as an inlined-from finding instead of aborting
`parity:api --calls` (trails#11245); the flip moves the class and re-cites the
segment, as RFC 0191's flip re-seated `LoggerThreadSafeLevel#initialize`.

**What this means.** About 4× RFC 0191's burn-down (992 + 198 rows against 257 + 30): one PR per
package with the LOC ceiling waived gives on the order of 40–60 PRs, activerecord split by
subsystem and activesupport, actiondispatch and trailties likely split too.

### 3. Dependent sources the 8.1 lock moves

Gemspec changes, which force a source: activesupport adds `json` and drops
`benchmark`; actiontext adds `action_text-trix ~> 2.1.15`. `json` is served by
ruby-compat's JSON; `benchmark`'s removal retires
`core_ext/benchmark` surface as the 8.0.5.2 flip already began
(`core_ext/benchmark_test.rb` left the AR closure); `action_text-trix` is the
Trix editor asset gem, which a Vite app installs from npm (`trix`), so its
port is a decision for the actiontext story, not a vendored source.

The 8.1.4.1 `Gemfile.lock` resolves these past trails' pinned refs (lockfile
moves are development resolution, not floors, and are bumped only where a
ported test or body needs the newer behaviour): date 3.5.1 (trails v3.4.1),
et-orbi 1.4.0 (v1.2.11), fugit 1.12.1 (v1.11.1), jbuilder 2.15.0 (v2.14.1),
libxml-ruby 6.0.0 (5.0.5), listen 3.10.0 (v3.9.0), mail 2.9.0 (2.8.1),
marcel 1.1.1 (v1.0.4), minitest 6.0.6 (v6.0.0), pg 1.6.3 (v1.6.2),
rack-session 2.1.2 (v2.1.1), rackup 2.3.1 (v2.2.1), rake 13.4.2 (v13.3.0),
sqlite3 2.9.4 (v2.7.3), thor 1.5.0 (v1.4.0), zeitwerk 2.8.1 (v2.7.3).
RFC 0191 moved each compared source to its Rails lock's version
(`size-and-sequence-the-dependent-source-bumps`, which bumped thor, sqlite3,
pg, zeitwerk and others to the 8.0.5.2 lock). This RFC follows that
precedent: `size-and-sequence-the-8-1-dependent-source-bumps` dry-runs each
source above, asks the owner whether any stops short of the 8.1 lock, and
files one story per source that moves, smallest first. The gemspec-forced
three are decided: `json` needs no source (ruby-compat's JSON);
`benchmark`'s removal is a ledger row the burn-down retires; and
`action_text-trix` is not vendored, because RFC 0219's owner decision already
takes Trix from npm.

The owner ruled on 2026-12-12, with the dry-run reports in hand, that no source
stops short of the 8.1 lock. All seventeen target tags match the lock, solid_cache
1.0.10 (v1.0.9) included. One `bump-*` story per source is filed, mail's split
into a pin floor, a ledgered flip and a burn-down. The RFC closes only when those stories are done or
closed with a reason.

### 4. Version numbers and the first release

RFC 0191 § 6 holds the analysis. Its recommendation is carried forward for the
owner to rule on: scheme (b), trails' `major.minor` mirrors the Rails minor and
`patch` is trails' own counter, maturity carried by prerelease tags
(`8.1.0-alpha.N`), and the first public release waits for this bump, so the
first published line is 8.1 and no 8.0 line needs a stable branch.

## Non-goals

- **Rails 8.2 or `main`:** no `v8.2*` tag exists.
- **Porting `action_text-trix` as a gem:** Trix ships from npm.

## Alternatives considered

- **Skip 8.1 and wait for 8.2:** leaves trails on an unsupported line.
- **Target `v8.1.4` instead of `v8.1.4.1`:** `v8.1.4.1` (2026-11-04) is
  `v8.1.4` plus fixes for 21 GHSAs; mirroring `v8.1.4` would ship ports of
  code with known advisories, the reason RFC 0191 moved from `v8.0.5.1` to
  `v8.0.5.2`.

## Rollout

1. Tooling: `bump-ledger-covers-the-8-1-row-shapes`.
2. Entry: `rails-8-1-entry-checks` (pins 0 DRIFT / 0 STALE at `v8.0.5.2`,
   no open ledger, dry run re-run on the day).
3. Flip: `flip-the-rails-ref-to-v8-1-4-1`.
4. Tag: `tag-rails-8-0-5-2-on-the-flip-parent`.
5. Generate: `generate-the-rails-8-1-burn-down-stories`.
6. Re-read: `reread-the-recited-rails-citations-against-v8-1-4-1`.
7. Dependent sources: `size-and-sequence-the-8-1-dependent-source-bumps`,
   then the stories it files.
8. Close: `close-out-the-rails-v8-1-4-1-bump`.

## Verification

The ledger is empty and deleted, `pnpm parity:api:pins` reports 0 DRIFT and 0
STALE, no `vendor/rails/v8.0.5.2` citation remains, and `parity:test --missing`
names no test upstream added between `v8.0.5.2` and `v8.1.4.1`, and every
story `size-and-sequence-the-8-1-dependent-source-bumps` files is done or
closed with a reason.

## Open questions

1. **Dependent sources.** Settled: every lock-moved gem moves to the 8.1
   lock's version (owner, 2026-12-12), and Trix comes from npm (RFC 0219; confirmed by the owner, 2026-12-13).
2. **Version scheme.** (b), per § 4. Owner to rule.
3. **Release timing.** First public release after this bump closes. Owner to
   rule.

## Changelog

- 2026-12-04: initial RFC, from RFC 0191's closing story
  (`write-the-retrospective-and-scope-the-rails-8-1-upgrade`), with the
  `v8.0.5.2` → `v8.1.4.1` dry run.
- 2026-12-13: § 3 and open question 1 record the dependent-source ruling and
  Trix's form.
