---
title: "@blazetrails/parity is publishable, and gives the same numbers outside trails as inside"
status: in-progress
updated: 2026-12-24
rfc: "0408-redis-client-gem-port"
cluster: parity-outside-monorepo
packages: [parity, scripts]
deps:
  [
    parity-comparison-stack-runs-as-one-command,
    parity-git-hooks-run-in-any-repository,
    parity-port-wide-lint-rules-ship-in-the-plugin,
  ]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11812
claim: "2026-12-24T17:44:44Z"
assignee: "parity-package-publishes-and-matches-the-monorepo"
blocked-by: null
closed-reason: null
---

## Context

The package is `private: true` at version `0.0.0`, exports `.ts` files, and relies on root dependencies it does not declare (`typescript-5`, `typescript-6`, `typescript-eslint`, `eslint`, `tinyglobby`, `yaml`, `better-sqlite3`). RFC 0272 called publishing its last story, and closed without one.

A fixture gem shows that the tool runs. It does not show that the tool is right. Trails already has a small MIT port with known numbers, connection-pool, so the test compares the same port in both places. This is the check that finds hidden assumptions before Sidekiq does.

## Acceptance criteria

- [ ] `@blazetrails/parity` is no longer private. It declares every dependency it uses, ships its `.rb` extractors and leaves out tests and the pipeline fixtures. The release workflow includes it. Its first publication is in `redis-client-first-npm-release`.
- [ ] A CI job packs it, copies connection-pool and its vendored gem into a temporary repository outside the workspace with `lib/` at the root, and installs every `@blazetrails/*` dependency from tarballs.
- [ ] There the full stack, the hooks and the lint rules pass, and every number (api, privates, calls, arms, tests, assertions) equals the one trails reports for connection-pool in the same run. A difference is a parity bug and is fixed here or filed with its cause.
- [ ] The job runs on every change under `packages/parity`, so a later change cannot break other repositories unnoticed.
- [ ] `packages/parity/README.md` has a section on using parity in another repository: config, hooks, lint, CI.
- [ ] No Sidekiq source or fixture is added to trails.
