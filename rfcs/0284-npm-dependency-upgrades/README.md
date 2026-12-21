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

### Automation: a plan for npm and for upstream Ruby

Both kinds of upgrade are found by hand today, and both sat unnoticed until
someone looked.

- **npm.** `.github/dependabot.yml` opens npm PRs for security advisories only
  (`open-pull-requests-limit: 0`) and ignores the three `typescript` entries.
  Nothing reports ordinary drift; this RFC exists because a manual
  `pnpm outdated -r` found 67 entries.
- **Upstream Ruby.** `vendor/sources.ts` pins about 160 sources (Rails, the
  gems it locks, MRI) to exact refs. A bump is a manual procedure,
  `vendor/README.md` § "Upgrading a source": `pnpm vendor:fetch --source --ref`,
  `pnpm parity:bump:dry-run`, the flip, then `pnpm parity:bump:stories` to
  generate the burn-down. Nothing watches upstream for a new tag, and nothing
  runs the dry-run until a person decides to. The `rails-8-1-upgrade-workflow`
  RFC found sixteen gem sources behind the 8.1 lock by reading a `Gemfile.lock`.

Story `plan-upgrade-automation-for-npm-and-upstream-ruby` writes the plan into
this section and files the stories that build it. The plan answers, for each
side:

1. **Detection.** What notices a new version, and how often: a scheduled
   workflow, dependabot or Renovate version updates for npm, a tag watcher over
   `vendor/sources.ts` origins for Ruby.
2. **Triage without a person.** Which bumps are applied automatically. For npm
   the sweep suggests a rule: in-range and patch bumps that pass CI open one
   grouped PR; a bump that fails CI or changes a published range is filed as a
   story with the failing output. For Ruby: the dry-run report sizes the bump,
   and a source whose report is empty flips without a burn-down.
3. **What a bot may not do.** Widen a published range past what CI installs,
   reseed a ratchet, add a bump-ledger row by hand, or re-pin a body nobody
   re-read (`vendor/README.md`); a major on a published peer range stays a
   human-approved story.
4. **Where the output goes.** One grouped PR per cadence, or stories in a
   standing RFC, and how duplicates of an already-filed story are avoided.
5. **Coupled pins.** `@rails/*` npm packages follow the vendored Rails ref,
   `@37signals/lexxy` and lexxy's `trix` follow `vendor/lexxy`, and the
   `typescript` aliases follow the `typescript-7-ground-floor` RFC. The
   automation must move each pair together or leave both.
6. **Cost.** CI minutes per cadence, and the PR volume the review loop absorbs.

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
5. `plan-upgrade-automation-for-npm-and-upstream-ruby`, independent of the
   rest; the stories it files join this RFC.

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
   Deferred to story `plan-upgrade-automation-for-npm-and-upstream-ruby`.

## Changelog

- 2026-12-08: initial RFC, filed from the dependency sweep
- 2026-12-08: added the automation plan for npm and upstream Ruby upgrades;
  typedoc 0.28.20 joined the website story (its plugin guards 0.28.18)
- 2026-12-08: added `generator-templates-follow-the-workspace-dependency-versions`
  from the review of trails#11286
- 2026-12-08: added `website-playground-webkit-smoke-on-playwright-1-65`; the
  website's playwright is held at 1.60.0
- 2026-12-08: added `mysql2-gem-port-on-npm-mysql2-3-26`; mysql2 is held below 3.20
