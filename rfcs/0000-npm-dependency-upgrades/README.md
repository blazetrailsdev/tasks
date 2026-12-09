---
rfc: "0000-npm-dependency-upgrades"
title: "npm dependency upgrades: the majors and held-back bumps the 2026-12-08 sweep left"
status: draft
created: 2026-12-08
updated: 2026-12-08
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
clusters:
  - toolchain
  - website
  - runtime-libs
  - rails-line
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — npm dependency upgrades

## Summary

On 2026-12-08 `pnpm outdated -r` listed 67 outdated npm dependencies across the
trails workspace. One sweep PR (trails#11286) moved everything that was safe to move
together. This RFC holds the eight upgrades that were not: each needs code
changes, a decision, or a tree-wide mechanical commit of its own.

## Motivation

Dependabot's npm entry is security-only (`open-pull-requests-limit: 0` in
`.github/dependabot.yml`), so version drift accumulates until someone sweeps.
The sweep found two cases where a published manifest's range already admitted a
version that breaks the port, so a fresh install of the published package got
code CI never tested:

- `@blazetrails/nokogiri` declared `parse5 ^8.0.0`; parse5 8.1.1 fails 20 HTML5
  tests through `gumbo.ts`'s tokenizer hooks.
- `@blazetrails/actioncable` declared `websocket-driver >=0.7.4`; 0.8.3 rejects
  the versionless handshake Rails' own client-socket test sends.

The sweep narrowed both ranges to what CI tests. Widening them again is work
this RFC tracks.

## Design

### What the sweep did

Moved, with build, typecheck, examples typecheck and targeted tests green:

- Minor and patch: the AWS SDK trio (3.1186.0), better-sqlite3 13.2, pg 8.23,
  mysql2 3.26, ioredis 6.1, nodemailer 10.6, smtp-server, yaml 2.9,
  `@noble/hashes` 2.5, tinyglobby 0.2.17, eslint 10.16, typescript-eslint 8.75,
  `@vitest/eslint-plugin`, eslint-config-prettier, ajv, `@sinonjs/fake-timers`,
  playwright and playwright-core 1.65.2, esbuild 0.28.2 in two examples, svelte,
  tailwind, typedoc, monaco-editor, the fontsource fonts, trix 2.1.20 in
  actiontext, electron, wrangler, and the expo 58.0.x and react patch releases.
- Majors that needed no code change: `@types/node` 26 (the engine floor is
  already Node 26), `@types/better-sqlite3` 9, lint-staged 17, marked 18 in
  `examples/electron-writebook`, `@cloudflare/workers-types` 5.
- Removed `commander` from the root manifest: nothing imports it.
- One code change: playwright 1.65 reworked its `Unboxed` type, so the
  structural host type in `packages/actiontext/lib/system-test-helper.ts` takes
  a `string` argument, the only one it passes.

### What is left, one story each

| Story                                                    | Cluster      | Why it was held                                             |
| -------------------------------------------------------- | ------------ | ----------------------------------------------------------- |
| `toolchain-moves-to-vitest-5-and-vite-8`                 | toolchain    | two majors each, a `vite-node` patch, published peer ranges |
| `prettier-3-10-reformats-the-tree`                       | toolchain    | reformats 212 files                                         |
| `website-moves-to-sveltekit-3-and-shiki-4`               | website      | four majors with migrations                                 |
| `nokogiri-gumbo-tokenizer-hooks-on-parse5-8-1`           | runtime-libs | 20 failing tests; range narrowed to `~8.0.0`                |
| `actioncable-client-socket-on-websocket-driver-0-8`      | runtime-libs | 2 failing tests and a decision; range narrowed to `^0.7.4`  |
| `image-processing-vips-option-table-on-wasm-vips-0-0-20` | runtime-libs | 1 failing test; exact peer pin                              |
| `activestorage-gcs-service-on-google-cloud-storage-9`    | runtime-libs | a major on a published peer range                           |
| `rails-npm-companions-move-to-8-1-with-the-flip`         | rails-line   | `@rails/*` pins follow the vendored Rails ref               |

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
- **Turning dependabot version updates on:** a separate decision about PR
  volume; this RFC is the one-off backlog.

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

## Changelog

- 2026-12-08: initial RFC, filed from the dependency sweep
