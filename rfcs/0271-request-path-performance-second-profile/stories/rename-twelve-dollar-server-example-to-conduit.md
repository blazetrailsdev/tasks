---
title: "Rename the example app to examples/conduit and move its bench harness to scripts/bench/conduit"
status: in-progress
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: harness
packages: ["examples", "website"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11073
claim: "2026-12-04T00:48:43Z"
assignee: "callbacks-catch-frame-per-run-callbacks-measurement"
blocked-by: null
closed-reason: null
---

## Context

The request-path benchmark app is being renamed from `examples/twelve-dollar-server` to `examples/conduit`, a generic name (operator decision, 2026-12-03). Its bench harness moves out of the example at the same time (operator decision, 2026-12-03), for three reasons:

- The harness also benchmarks the Rails reference app (`APP=rails`), so it belongs to neither app.
- An example is code people read.
- `scripts/bench/` already holds trails' benchmarks, and its README already describes the `/feed` chain.

Further benchmark apps would each get their own `scripts/bench/<app>/`.

On main, the old name and path appear in:

- `examples/twelve-dollar-server/` itself: the directory, its `package.json` name, `README.md` (including its "Bench" section) and `bench/`, which holds `run.sh`, `summarize.mjs`, `report.mjs`, `alloc-hook.mjs`, `profile-common.mjs`, `cpu-profile.mjs` and `heap-profile.mjs`;
- `.github/workflows/perf.yml`, lines 1, 15 and 67;
- `packages/website/docs/examples.md:14` and `packages/website/src/routes/is-js-native/+page.svelte:74`;
- `scripts/bench/README.md:22`;
- `pnpm-lock.yaml`, in the importer key, which `pnpm install` regenerates.

The upstream challenge repository `arjaythedev/twelve-dollar-server-challenge` is third-party and keeps its name. It is referenced at `perf.yml:40` and supplies the k6 `load.js` and the Rails reference app. References to it stay as they are.

Story and RFC prose in the tasks repo is history and is not rewritten.

## Acceptance criteria

- [ ] `git mv examples/twelve-dollar-server examples/conduit`, and rename the package in its `package.json`. The example keeps the app, its config, its tests and a short README with no bench machinery.
- [ ] `git mv examples/conduit/bench scripts/bench/conduit`.
  - `run.sh` finds the app through `APP_DIR`, which defaults to `examples/conduit` resolved from the repo root, instead of a path relative to itself.
  - The Rails app path and the challenge checkout stay as they are configured today.
- [ ] The bench instructions move from the example's README "Bench" section to `scripts/bench/conduit/README.md`. `scripts/bench/README.md` links to them.
- [ ] Update every reference listed above. `perf.yml` runs `bash scripts/bench/conduit/run.sh`. Afterwards, `git grep -i twelve.dollar` finds only references to the upstream challenge repository.
- [ ] `run.sh`'s default output directory and the report titles say conduit.
- [ ] The `perf.yml` workflow still resolves its paths. Check it with `workflow_dispatch` or a careful read, not by waiting for the daily run.
- [ ] `pnpm install` regenerates the lockfile key. Commit it with the move.

## Verification

- Run `bash scripts/bench/conduit/run.sh` at smoke size, locally or on the rig, with each of `PASS=plain`, `cpu` and `alloc`, and with `APP=rails`.
- Confirm the website build's links resolve.
