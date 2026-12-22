---
rfc: "0284-npm-dependency-upgrades"
title: "Dependency upgrades: the bumps the 2026-12-08 npm sweep left, and a plan to automate npm and upstream Ruby upgrades"
status: active
created: 2026-12-08
updated: 2026-12-21
owner: "@deanmarano"
packages:
  - scripts
  - website
  - nokogiri
  - actioncable
  - image-processing
  - activestorage
  - actiontext
  - lexxy
  - browser-runtime
  - actionpack
  - trailties
  - vitest-matchers
  - activerecord-cli
  - mysql2
  - activerecord
clusters:
  - toolchain
  - website
  - runtime-libs
  - rails-line
  - automation
---

# RFC 0284 — npm dependency upgrades

## Summary

On 2026-12-08 `pnpm outdated -r` listed 67 outdated npm dependencies across the
trails workspace. One sweep PR (trails#11286) moved everything that was safe to move
together. This RFC holds the upgrades that were not: each needs code
changes, a decision, or a tree-wide mechanical commit of its own. It also
commissions a plan for automating upgrades on both sides of the port: the npm
dependencies, and the upstream Ruby sources trails mirrors.

## Motivation

Dependabot's npm entry is security-only (`open-pull-requests-limit: 0` in
`.github/dependabot.yml`), so version drift accumulates until someone sweeps.
The sweep found three cases where a published manifest's range already admitted a
version that breaks the port, so a fresh install of the published package got
code CI never tested:

- `@blazetrails/nokogiri` declared `parse5 ^8.0.0`; parse5 8.1.1 fails 20 HTML5
  tests through `gumbo.ts`'s tokenizer hooks.
- `@blazetrails/mysql2` and `@blazetrails/activerecord` declared the peer
  `mysql2 ^3.18.2`; 3.26.1 fails two MariaDB tests.
- `@blazetrails/actioncable` declared `websocket-driver >=0.7.4`; 0.8.3 rejects
  the versionless handshake Rails' own client-socket test sends.

The sweep narrowed all three ranges to what CI tests. Widening them again is work
this RFC tracks.

## Design

### What the sweep did

Moved, with build, typecheck, examples typecheck and targeted tests green:

- Minor and patch: the AWS SDK trio (3.1186.0), better-sqlite3 13.2, pg 8.23,
  ioredis 6.1, nodemailer 10.6, smtp-server, yaml 2.9,
  `@noble/hashes` 2.5, tinyglobby 0.2.17, eslint 10.16, typescript-eslint 8.75,
  `@vitest/eslint-plugin`, eslint-config-prettier, ajv, `@sinonjs/fake-timers`,
  playwright and playwright-core 1.65.2 (every importer but `packages/website`,
  held at 1.60.0: see `website-playground-webkit-smoke-on-playwright-1-65`), esbuild 0.28.2 in two examples, svelte,
  tailwind, monaco-editor, the fontsource fonts, trix 2.1.20 in
  actiontext, electron, wrangler, and the expo 58.0.x and react patch releases.
- Majors that needed no code change: `@types/node` 26 (the engine floor is
  already Node 26), `@types/better-sqlite3` 9, lint-staged 17, marked 18 in
  `examples/electron-writebook`, `@cloudflare/workers-types` 5.
- Removed `commander` from the root manifest: nothing imports it.
- One code change: playwright 1.65 reworked its `Unboxed` type, so the
  structural host type in `packages/actiontext/lib/system-test-helper.ts` takes
  a `string` argument, the only one it passes.

### What is left, one story each

| Story                                                          | Cluster      | Why it was held                                                      |
| -------------------------------------------------------------- | ------------ | -------------------------------------------------------------------- |
| `toolchain-moves-to-vitest-5-and-vite-8`                       | toolchain    | two majors each, a `vite-node` patch, published peer ranges          |
| `prettier-3-10-reformats-the-tree`                             | toolchain    | reformats 212 files                                                  |
| `website-moves-to-sveltekit-3-and-shiki-4`                     | website      | four majors with migrations                                          |
| `website-playground-webkit-smoke-on-playwright-1-65`           | website      | WebKit playground smoke fails on playwright 1.65's build             |
| `nokogiri-gumbo-tokenizer-hooks-on-parse5-8-1`                 | runtime-libs | 20 failing tests; range narrowed to `~8.0.0`                         |
| `actioncable-client-socket-on-websocket-driver-0-8`            | runtime-libs | 2 failing tests and a decision; range narrowed to `^0.7.4`           |
| `image-processing-vips-option-table-on-wasm-vips-0-0-20`       | runtime-libs | 1 failing test; exact peer pin                                       |
| `mysql2-gem-port-on-npm-mysql2-3-26`                           | runtime-libs | 2 failing MariaDB tests; range narrowed to `>=3.18.2 <3.20.0`        |
| `activestorage-gcs-service-on-google-cloud-storage-9`          | runtime-libs | a major on a published peer range                                    |
| `rails-npm-companions-move-to-8-1-with-the-flip`               | rails-line   | `@rails/*` pins follow the vendored Rails ref                        |
| `plan-upgrade-automation-for-npm-and-upstream-ruby`            | automation   | the plan this RFC commissions; it files its own stories              |
| `generator-templates-follow-the-workspace-dependency-versions` | toolchain    | ranges written by generators are literals `pnpm outdated` cannot see |

### Rules for an upgrade PR

- A dependency PR runs `pnpm papers --write` and commits `papers.lock.json`.
- After a bump of a type package that other packages receive as a peer
  (`@types/node`), check the lockfile holds one version of it:
  `grep -c "@types/node@<old>" pnpm-lock.yaml` must be 0, else two `vite`
  instances with unrelated types appear (`pnpm update -r --no-save @types/node`
  re-resolves them).
- A published range is never wider than what CI installs. Where a newer version
  breaks the port, narrow the range in the same PR that discovers it and file
  the adaptation here.

### Automation: npm and upstream Ruby

Operator decisions, 2026-12-21: npm uses Dependabot version updates; npm majors
are reported, not opened; upstream Ruby is report-only, and a person starts
every flip; the operator turns on Dependabot alerts and security updates.

**State found on 2026-12-21.** `pnpm outdated -r` lists 50 packages (12 patch,
26 minor, 12 major). `vendor/sources.ts` holds 88 sources; `git ls-remote --tags`
on all of them takes 9 seconds and shows 42 with a newer tag (8 major, 17 minor,
17 patch), before the holds below. Dependabot alerts and security updates are off in the
repository's settings, so the `npm-security` group in `.github/dependabot.yml`
has never been able to open a PR.

#### npm

- **Tool and cadence.** The npm entry in `.github/dependabot.yml` runs weekly,
  on the day after the github-actions entry, with one group of `minor` and
  `patch` updates and `open-pull-requests-limit: 1`. `versioning-strategy:
increase`, never `widen`. The default 3-day cooldown stays.
- **What opens unattended.** That one PR. Dependabot has no automerge; a person
  or an agent merges it. Majors are ignored in the config and listed by the
  drift report below; each is a story in this RFC before anyone bumps it.
- **What Dependabot cannot do.** It runs no script of ours, so its PR reds
  Papers whenever a license or dependency moves, and leaves the generator
  templates behind. `pnpm deps:finish` does both in one command, and whoever
  picks the PR up runs it and pushes one commit whose message carries
  `[dependabot skip]`, so Dependabot may still rebase over it. No workflow holds
  a write token over a Dependabot branch: that PR runs code nobody has read.
- **A bump that fails CI.** The person or agent on the PR adds an `ignore` entry
  for that package to `.github/dependabot.yml`, in a PR from main, and files a
  story here with the failing output. The entry's comment is the story id. That
  is also the duplicate check: an ignored package is not proposed again, and a
  guard fails an entry that names no open story. The CLI's database is on the
  operator's machine, so no workflow files a story.
- **Generator templates.** `packages/trailties/lib/generators/trails/app/templates/package.json.tt`
  and `packages/activerecord-cli/lib/init.ts` write ranges `pnpm outdated`
  cannot see. `app-generator.trails.test.ts` and `init.test.ts` hold them to the
  workspace manifests, so a bump that moves a manifest without them is red;
  `pnpm deps:finish` moves them. prettier's version is also spelled in `ci.yml`.
- **prettier is left out of the group.** A minor reformats the tree (3.10: 232
  files), and that commit ships alone.

#### Upstream Ruby

- **Detection.** A weekly workflow runs `git ls-remote --tags` for every entry of
  `vendor/sources.ts` and compares versions. It clones nothing. A source pinned
  to a commit (`surfguard`) is listed as unwatched.
- **What holds a source back.** The report prints a newer tag as _held_, with the
  reason, when the pin follows something else: the gems Rails' `Gemfile.lock`
  resolves (`vendor/README.md`, the dependent-source rule), `lexxy` and the
  other gems Campfire's lock sets, and `ruby`, which follows the MRI version
  the port cites.
- **Dry run.** Each tag that is new since the last report and not held gets
  `pnpm parity:bump:dry-run --source <name> --ref <tag>` in a matrix job of its
  own, at most 5 a week, smallest version step first. The rest wait for the next
  week and are listed as waiting.
- **Where it goes.** One standing GitHub issue, "Upstream drift", whose body is
  replaced each week: npm majors, Ruby tags, held sources, and each dry run's
  counts with a link to its report. The report JSON is a workflow artifact; the
  person who starts the flip commits it under `vendor/<source>/bump-ledger/reports/`.
  The jobs that run repository code have `contents: read`; a separate job that
  runs none of it has `issues: write`.
- **Which reports flip without a burn-down RFC.** The issue labels each one:
  - _empty_: no seed row, and every gate green on the candidate. One PR.
  - _one PR_: a seed whose rows and the fix for every red gate fit the PR
    ceiling (`vendor/README.md` § "Minor and patch bumps"). One PR, no ledger.
  - _ledger_: anything larger. A flip PR with a ledger, and a burn-down RFC.

  The label is a size estimate for the person who starts the flip. No label
  starts one.

#### Coupled pins

Dependabot ignores each of these at every update type, and the drift report
lists them under what they follow:

| Pin                                                                                  | Moves with                                                     |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| `@rails/actioncable`, `actiontext`, `activestorage`                                  | the `rails` ref in `vendor/sources.ts`                         |
| `@37signals/lexxy` and `trix` in `packages/lexxy`                                    | the `lexxy` ref                                                |
| `trix` in `packages/actiontext`                                                      | by hand: Dependabot ignores by name, so lexxy's hold covers it |
| `typescript`, `typescript-5`, `typescript-6`                                         | the `typescript-7-ground-floor` RFC                            |
| `expo`, `expo-*`, `babel-preset-expo`, `react-native`                                | the example's Expo SDK line                                    |
| `playwright`, `playwright-core`, `mysql2`, `websocket-driver`, `parse5`, `wasm-vips` | the open story here that holds each                            |

#### Rules the automation enforces

1. No published range is wider than what CI installs. Enforced by a test over
   every published manifest, not by review.
2. No ratchet reseed. No automation job runs a `--write` gate command.
3. No hand-added bump-ledger row, and no re-pin of a body nobody re-read. The
   Ruby jobs have no write access to the repository, so they can do neither.
4. A coupled pair moves together or not at all. Enforced by a test.
5. A major on a published peer range is a story a person approved.

#### Cost

One npm PR a week. Dependabot PRs are not drafts, so each push runs the full
suite: recent full runs took 160 to 300 job-minutes, against 20 to 45 for a
draft. `rebase-strategy: disabled` keeps that to about two runs, the PR and its
`deps:finish` commit. The drift listing takes under a minute of work; the dry
runs are capped at 5 jobs. The repository is public, so hosted minutes are free
and the limit is runner concurrency.

#### Stories

| Story                                           | Piece                                         |
| ----------------------------------------------- | --------------------------------------------- |
| `dependabot-npm-weekly-minor-and-patch-group`   | the config, the ignores and their guard       |
| `deps-finish-command-for-a-dependabot-pr`       | papers, templates and `ci.yml` in one command |
| `enable-dependabot-alerts-and-security-updates` | the two repository settings, by the operator  |
| `published-ranges-no-wider-than-ci-installs`    | rule 1's test                                 |
| `coupled-npm-pins-follow-their-vendored-ref`    | rule 4's test                                 |
| `weekly-upstream-drift-report`                  | detection for Ruby tags and npm majors        |
| `upstream-drift-dry-runs-new-ruby-tags`         | the capped dry runs and their labels          |

## Non-goals

- **`typescript`, `typescript-5`, `typescript-6`:** owned by the
  `typescript-7-ground-floor` RFC (`typescript-7-1-final-pin`); dependabot
  ignores them for the same reason.
- **`@37signals/lexxy` 1.x and lexxy's `trix 2.1.12`:** they follow
  `vendor/lexxy/v0.9.24`, which `vendor/sources.ts` pins to Campfire's
  `Gemfile.lock`. They move with that vendored ref, not on npm's schedule.
- **expo 58.1 in `examples/react-native-notes`:** an Expo SDK minor moves its
  companion packages together; the example stays on its `~58.0` line until
  someone works on it.

## Alternatives considered

- **File each story in its package's surfaced-deviations bucket:** those
  buckets are for Rails-fidelity debt, most of the packages here have no active
  bucket, and the toolchain stories have no package at all.
- **One PR for everything:** the prettier reformat alone touches 212 files, and
  the vitest and vite majors need their own CI evidence.

## Rollout

1. `nokogiri-gumbo-tokenizer-hooks-on-parse5-8-1`,
   `actioncable-client-socket-on-websocket-driver-0-8`,
   `image-processing-vips-option-table-on-wasm-vips-0-0-20`,
   `activestorage-gcs-service-on-google-cloud-storage-9`: independent, any order.
2. `toolchain-moves-to-vitest-5-and-vite-8`, then
   `website-moves-to-sveltekit-3-and-shiki-4`, which needs its vite.
3. `prettier-3-10-reformats-the-tree`, when the open-PR queue is short.
4. `rails-npm-companions-move-to-8-1-with-the-flip`, after the Rails 8.1 flip.
5. The automation stories (§ "Automation", "Stories"):
   `dependabot-npm-weekly-minor-and-patch-group` after
   `deps-finish-command-for-a-dependabot-pr`, and
   `upstream-drift-dry-runs-new-ruby-tags` after `weekly-upstream-drift-report`;
   the rest in any order.

## Verification

`pnpm outdated -r` lists only the Non-goals above, and `pnpm peers check`
reports no issue (today: `vite` 6.4.6 against actionpack's `>=7.0.0`, and
`vitest` 3.2.4 against `@cloudflare/workers-utils`' `^4.1.0 || ^5.0.0`).

## Open questions

1. **Does actioncable move to websocket-driver 0.8?** Recommendation: yes, with
   the versionless handshake handled so Rails' test passes unedited; decided in
   `actioncable-client-socket-on-websocket-driver-0-8`.
2. **Is this RFC activated now?** It is filed `draft` so the operator chooses
   when agents start on toolchain majors: `pnpm tasks rfc-status <this rfc> active`.

3. **Which tool detects npm drift, and what watches upstream Ruby tags?**
   Resolved 2026-12-21 by the operator: Dependabot version updates for npm
   (majors reported only), and a weekly report for Ruby that starts no flip.

## Changelog

- 2026-12-08: initial RFC, filed from the dependency sweep
- 2026-12-08: added the automation plan for npm and upstream Ruby upgrades;
  typedoc 0.28.20 joined the website story (its plugin guards 0.28.18)
- 2026-12-08: added `generator-templates-follow-the-workspace-dependency-versions`
  from the review of trails#11286
- 2026-12-08: added `website-playground-webkit-smoke-on-playwright-1-65`; the
  website's playwright is held at 1.60.0
- 2026-12-08: added `mysql2-gem-port-on-npm-mysql2-3-26`; mysql2 is held below 3.20
- 2026-12-21: § "Automation" holds the decided plan, with seven stories filed
  from it; the operator's answers are recorded there
