---
title: "Create the LGPL Sidekiq repository"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-setup
packages: [sidekiq]
deps: [redis-client-first-npm-release]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The port is a derivative of LGPL-3.0 code, so it lives in its own repository (operator, 2026-12-22). Upstream is `https://github.com/sidekiq/sidekiq`, tag `v8.1.8`, SHA `1b9e2c30c168a1733c748872fce813f0c7938d6d`. Creating the GitHub repository is an operator step.

## Acceptance criteria

- [ ] The repository has the LGPL-3.0 and GPL-3.0 texts, and a NOTICE that names Contributed Systems LLC, the upstream version, and the fact that the files were translated. `package.json` has `"license": "LGPL-3.0-only"`, or the identifier the operator settles on.
- [ ] Sidekiq is vendored at the tag above. Trails packages come from npm at a pinned version.
- [ ] CI runs typecheck, lint, tests against a real Redis, `parity:api` and `parity:test`.
- [ ] The baseline counts from the first parity run replace the grep counts in the RFC README.
- [ ] `tui.rb`, `tui/**`, `bin/kiq`, `profiler.rb` and `job/iterable/csv_enumerator.rb` are `PERMANENT` unported files, with this RFC's Non-goals as the reason.
