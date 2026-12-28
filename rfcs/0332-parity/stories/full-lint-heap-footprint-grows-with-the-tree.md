---
title: "Run the full local lint in the CI shards and lower the ESLint heap cap"
status: draft
updated: 2026-10-02
rfc: "0332-parity"
cluster: null
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm lint` (`package.json:16`, `eslint .`) is run in full by the `Lint` CI job on every push to `main` and on any PR touching a `LINT_ALL_RE` file (`.github/workflows/ci.yml`, the `changes` job). Its memory footprint grows with the tree and has now outgrown its heap cap twice in effect: main went red at b03ec13f with a V8 heap OOM (exit 134), fixed in trails PR 8377 by raising `--max-old-space-size` from 6144 MB to 10240 MB. That is headroom, not a cure.

Measured on main at 7d299048 with `node --max-old-space-size=14000 --trace-gc node_modules/eslint/bin/eslint.js .`:

- 13 mark-compacts; largest live heap after one: 5993 MB; largest heap entering one: 6671 MB.
- Peak RSS 7.9 to 8.1 GB, wall time about 7:25 on a 24-core host.
- The GitHub-hosted runner has 16 GB, so the 10240 MB cap is the last comfortable step.

The likely driver is the typed-lint block at `eslint.config.mjs:1066-1090`: `projectService` is enabled for `files: ["**/*.ts"]` to serve `@typescript-eslint/no-unnecessary-type-assertion` (and the `no-misused-promises` / `no-floating-promises` block below it), so one ESLint process holds a TypeScript program for every package's tsconfig at once. This is a hypothesis; the first step is to confirm it with a heap profile or by running with the typed block disabled.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- CI no longer lints the tree in one process: the full run is split into nine package shards and `rest` (`scripts/ci/lint-shard-paths.mjs`, `pnpm lint:shard`). Its comment gives the cause: ESLint keeps every TypeScript project it opens until it exits.
- `lint`, `lint:shard` and `lint:files` still set `--max-old-space-size=10240` (`package.json:25,28,29`), and a local `pnpm lint` is still one process.

## Acceptance criteria

- [ ] `pnpm lint` runs the same shards, one process each, so its peak live heap is a shard's and not the tree's.
- [ ] `--max-old-space-size` in `lint`, `lint:shard` and `lint:files` is lowered to the measured peak plus margin, and the PR body records the figures.
- [ ] No rule is disabled or narrowed to buy the memory, and no `eslint-disable` is added.
