---
title: "The comparison gate stack is one parity command, for one package or the whole repository"
status: in-progress
updated: 2026-12-23
rfc: "0408-redis-client-gem-port"
cluster: parity-outside-monorepo
packages: [parity, scripts]
deps: [parity-tooling-runs-outside-the-monorepo]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11772
claim: "2026-12-23T21:59:24Z"
assignee: "parity-comparison-stack-runs-as-one-command"
blocked-by: null
closed-reason: null
---

## Context

The list of gates that makes up a comparison is not in the package. `scripts/ci/scoped-comparison.sh` holds about 20 of them with their order, `ci.yml`'s `rails-comparison` job holds the full list as steps, and `parity:changed` shells the script. A second repository would have to copy both and would then miss every gate added later.

RFC 0285 plans to retire the script at its cutover. Until then this adds a command beside it and changes no existing entry point.

## Acceptance criteria

- [ ] One command runs the full stack for a repository, and the same command with a package runs the scoped one. It needs no file from trails' `scripts/`.
- [ ] `parity:changed` and the pre-push record use it, so they work in a repository without `scripts/ci/`.
- [ ] Under `GITHUB_ACTIONS` each gate is its own log group, and failures are annotated with file and line.
- [ ] It can write `package-summary.json` for a repository outside trails, in the shape trailmap reads.
- [ ] A trails test fails when a gate is in `ci.yml` or `scoped-comparison.sh` but not in the command, or the reverse, unless a listed reason covers it.
