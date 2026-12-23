---
title: "Create the LGPL Sidekiq repository so the fleet can work in it"
status: blocked
updated: 2026-12-23
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-setup
packages: [sidekiq]
deps: [redis-client-first-npm-release]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator-worked: creates a GitHub repository, and ringo has no route to it yet. A spawned worker would land in trails."
closed-reason: null
---

## Context

The port is a derivative of LGPL-3.0 code, so it lives in its own repository (operator, 2026-12-22). Upstream is `https://github.com/sidekiq/sidekiq`, tag `v8.1.8`, SHA `1b9e2c30c168a1733c748872fce813f0c7938d6d`.

This is an operator step for two reasons: only the operator can create the repository, and until ringo has a route for this RFC (`ringo-routes-sidekiq-stories`) a spawned worker would land in trails.

ringo needs one file from every repository it spawns into: `scripts/start-worktree.sh`, at that path, with the same arguments as trails' and trailmap's.

## Acceptance criteria

- [ ] The repository has the LGPL-3.0 and GPL-3.0 texts, and a NOTICE that names Contributed Systems LLC, the upstream version, and the fact that the files were translated. `package.json` has `"license": "LGPL-3.0-only"`, or the identifier the operator settles on.
- [ ] Its layout is one package at the root: `lib/`, `test/`, `parity.config.ts`. That is how an outside project would use parity, so it is what gets tested.
- [ ] `scripts/start-worktree.sh <name>` and `--branch <branch> [<name>]` create `$WORKTREES_ROOT/<name>`, install, link the vendored gem from the main checkout and link a tasks checkout. `pnpm tasks` works in the worktree.
- [ ] `CLAUDE.md` holds the port's rules: no attribution, no Sidekiq code in trails, no Pro or Enterprise sources, and **a trails or parity bug is fixed in trails, never worked around here**, which is trailmap's rule. A finding about parity is filed in the `parity` backlog RFC, with a reproduction that contains no Sidekiq code.
- [ ] `main` is protected and CI is required, as in trails.
