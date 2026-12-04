---
rfc: "0000-rails-8-1-upgrade-workflow"
title: "Rails 8.1 upgrade: v8.0.5.2 to v8.1.4.1 by RFC 0191's procedure, the dependent sources the 8.1 lock moves, and the version scheme"
status: draft
created: 2026-12-04
updated: 2026-12-04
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
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number at merge. -->

# RFC — Rails 8.1 upgrade workflow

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
thirteen gates red; this RFC re-measures from the `v8.0.5.2` base, whose
132-odd re-verified bodies no longer count.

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

Pending: `pnpm parity:bump:dry-run --source rails --ref v8.1.4.1` from the
`v8.0.5.2` base is running, and its tables replace this paragraph before the
RFC moves to `active`. RFC 0191 § 8's `v8.0.2` → `v8.1.4` figures (728 DRIFT /
125 STALE pins in 288 files, 1,239 tests added, 13 gates red) are the upper
bound.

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
Each is its own story after the flip, gemspec-forced first, smallest first.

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

## Rollout

1. Entry: `rails-8-1-entry-checks` (pins 0 DRIFT / 0 STALE at `v8.0.5.2`,
   no open ledger, dry run re-run on the day).
2. Flip: `flip-the-rails-ref-to-v8-1-4-1`.
3. Tag: `tag-rails-8-0-5-2-on-the-flip-parent`.
4. Generate: `generate-the-rails-8-1-burn-down-stories`.
5. Re-read: `reread-the-recited-rails-citations-against-v8-1-4-1`.
6. Dependent sources (§ 3), each its own story, filed by the flip PR.
7. Close: `close-out-the-rails-v8-1-4-1-bump`.

## Verification

The ledger is empty and deleted, `pnpm parity:api:pins` reports 0 DRIFT and 0
STALE, no `vendor/rails/v8.0.5.2` citation remains, and `parity:test --missing`
names no test upstream added between `v8.0.5.2` and `v8.1.4.1`.

## Open questions

1. **Version scheme.** (b), per § 4. Owner to rule.
2. **Release timing.** First public release after this bump closes. Owner to
   rule.

## Changelog

- 2026-12-04: initial RFC, from RFC 0191's closing story
  (`write-the-retrospective-and-scope-the-rails-8-1-upgrade`), with the
  `v8.0.5.2` → `v8.1.4.1` dry run.
