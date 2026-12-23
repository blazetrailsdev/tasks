---
title: "Every parity command finds its root and config from the repository it runs in"
status: in-progress
updated: 2026-12-23
rfc: "0408-redis-client-gem-port"
cluster: parity-outside-monorepo
packages: [parity]
deps: [parity-vendored-sources-load-from-the-consumer]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11768
claim: "2026-12-23T16:01:13Z"
assignee: "parity-tooling-runs-outside-the-monorepo"
blocked-by: null
closed-reason: null
---

## Context

The Sidekiq port lives in its own repository, because Sidekiq is LGPL-3.0, and needs the same gates. RFC 0272 taught the config file to describe another repository, and `packages/parity/test/fixtures/parity-config/` compares a fixture gem. The commands still assume trails:

- `bin/parity.js` sets `ROOT` to three directories above `lib/` and `chdir`s there. From `node_modules` that is `node_modules` itself.
- 19 non-test modules import `../../../../parity.config.js` statically.
- `lib/output-dir.ts` writes inside the package, and `class-paths.ts` and `staged.ts` keep `constant-residue.json` there. An installed package must not write to itself.
- Paths such as `packages/<dir>/lib` are spelled out, as in `changed.ts`'s `FOLDER_RE` and `pre-push.ts`'s `COMPARED_RE`. A one-gem repository has `lib/` and `test/` at its root.

RFC 0394's `app-migration-trailmap-adopter` covers the app-parity CLI, not these gem gates. RFC 0285 keeps the existing commands' output fixed until its cutover, so this changes where they look and nothing they print in trails.

## Acceptance criteria

- [ ] The root is found by walking up from the working directory to `parity.config.ts`, as `findParityConfig` does. No command derives it from the package's own location.
- [ ] No module imports the root config by relative path; each takes the loaded one.
- [ ] Generated output and `constant-residue.json` live in the consuming repository, at paths the config names. Trails keeps its current paths.
- [ ] A repository with `lib/`, `test/` and `parity.config.ts` at its root, and no `packages/`, runs `parity:api`, `parity:test` and every ratchet gate. A command that only makes sense in trails (`pipeline:*`, `stats:sync`, `guards`) says so and exits non-zero.
- [ ] The rows of trails' `parity/conventions.ts` that describe Ruby in general (hooks, protocol names) are exported for other repositories to use. Rows about a trails package stay in trails.
- [ ] `pnpm parity:api` and `pnpm parity:test` numbers in trails are unchanged.
