---
title: "The tasks CLI starts in under 1s"
status: in-progress
updated: 2026-12-16
rfc: "0384-agent-dev-loop"
cluster: local-tool-overhead
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11509
claim: "2026-12-16T18:20:25Z"
assignee: "agent-shells-resolve-repo-tool-versions"
blocked-by: null
---

## Context

The `tasks` CLI cost 15.3h over 2,033 calls in the sample (median 6.1s). `tasks where` takes 5.6s, and `pnpm tasks where` takes 7.0s through the `scripts/tasks/tasks.sh` shim. The tasks repo's `bin/tasks` execs `node_modules/.bin/tsx src/cli.ts`, which transpiles on every call. The fix is in the tasks repo; the trails part is the shim and the docs. `move-the-tasks-cli-into-trailmap` (blocked) would move the CLI, and this story does not wait for it.

## Acceptance criteria

- [ ] `bin/tasks` runs a prebuilt JS entry, or uses Node's native type stripping, with no per-call transpile. A stale build is detected and rebuilt, or refused with a clear message.
- [ ] `tasks where` takes under 1s on an idle host.
- [ ] Every verb behaves the same (the tasks repo's test suite is green).
- [ ] trails' `CLAUDE.md` and skills prefer bare `tasks`, which skips pnpm startup, wherever `pnpm tasks` is not required.
