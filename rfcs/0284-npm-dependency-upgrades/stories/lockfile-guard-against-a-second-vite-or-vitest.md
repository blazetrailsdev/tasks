---
title: "A lockfile with a second vite or vitest instance fails one named test"
status: done
updated: 2026-12-24
rfc: "0284-npm-dependency-upgrades"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11794
claim: "2026-12-24T12:14:45Z"
assignee: "lockfile-guard-against-a-second-vite-or-vitest"
blocked-by: null
closed-reason: null
---

## Context

Dependabot's lockfile for trails#11777 (4 bumps, none of them vite) added a
second `vite@8.4.4` beside `vite@8.4.5`. `packages/vitest-matchers`,
`packages/dotenv` and `packages/omniauth` then resolved a second peer variant
of `vitest@5.1.2`, so the `declare module "vitest"` in
`packages/vitest-matchers/lib/index.ts:53` augmented a different copy from the
one other packages use. CI went red across Repo Checks, SQLite, Website,
Quickstart and every Playground smoke with `Property 'toEqualRuby' does not
exist on type 'Assertion<void, unknown>'`, which does not name the cause.

`scripts/deps/coupled-pins.test.ts:31` guards playwright by comparing the
versions the importers install. It would miss this: both vitest copies were
5.1.2 and differed only in their vite peer.

`pnpm deps:finish` (`scripts/deps/finish-cli.ts`, `scripts/deps/finish.ts`)
moves generator ranges and papers, but does not touch the lockfile. The repair
that worked: write main's `pnpm-lock.yaml` over the branch's, then
`pnpm install --lockfile-only`. An importer whose wide range still admits the
old version keeps it: `packages/actionpack` has `playwright: ^1.40.0` and had
to be moved to 1.66.1 by hand.

## Acceptance criteria

- A test in `scripts/deps/` fails, naming the package and its variants, when
  `pnpm-lock.yaml` holds more than one `vite` version or more than one `vitest`
  snapshot. It is checked to fail on the lockfile of commit 72c6fde81d.
- The failure message states the repair command.
- `pnpm deps:finish` performs that repair, or CONTRIBUTING.md documents it,
  including the case of an importer left on the old version by a wide range.
