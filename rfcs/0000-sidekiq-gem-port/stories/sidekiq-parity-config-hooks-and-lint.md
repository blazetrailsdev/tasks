---
title: "Set up parity, the git hooks and lint in the Sidekiq repository"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-setup
packages: [sidekiq]
deps: [ringo-routes-sidekiq-stories]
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

The repository gets the same local workflow as trails (operator, 2026-12-22), from the published `@blazetrails/parity`. Nothing is copied from trails' `scripts/` or `eslint/`: if something has to be copied, that is a gap in the package.

## Acceptance criteria

- [ ] Sidekiq is vendored at `v8.1.8` with `parity vendor:fetch` and a lock file. Trails packages come from npm at one exact version.
- [ ] `parity.config.ts` lists the unit with no `exempt` entry. `tui.rb`, `tui/**`, `bin/kiq`, `profiler.rb` and `job/iterable/csv_enumerator.rb` are `PERMANENT` unported files, with this RFC's Non-goals as the reason.
- [ ] husky runs the same four hooks as trails: pre-commit (lint-staged, `parity staged`), pre-push (`parity pre-push`), post-merge and post-rewrite (lint of rewritten files).
- [ ] ESLint uses the parity plugin with every port-wide rule at trails' severity. Prettier and TypeScript settings match trails.
- [ ] A commit with a lint error and a push with no passing `parity:changed` are both refused. The PR shows each refusal.
- [ ] The baseline counts from the first parity run replace the grep counts in this RFC's README.
