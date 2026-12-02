---
title: "Move 130 files off the bare ruby-compat specifier: mail group"
status: in-progress
updated: 2026-12-02
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: guards
packages: [mail, actionmailbox, actionmailer, net-smtp, marcel, mini-mime]
deps: [restrict-bare-ruby-compat-import-in-package-lib]
deps-rfc: []
est-loc: 520
priority: null
pr: trails#11013
claim: "2026-12-02T15:16:26Z"
assignee: "barrel-migration-mail"
blocked-by: null
closed-reason: null
---

## Context

Files in `packages/<pkg>/lib` with a runtime `from "@blazetrails/ruby-compat"` import, counted on trails `b93373ccb0`: mail 74, actionmailbox 29, actionmailer 18, net-smtp 4, marcel 4, mini-mime 1. 130 files.

RFC 0192 moved the core packages onto subpaths and built the tools: `scripts/boot-graph/scc-map.json` maps every barrel export to its owning `dist` module, and the 0192 migration PRs (trails#10836, trails#10844) are the codemod's worked examples. `migrate-the-remaining-packages-off-the-ruby-compat-barrel` is `done` with these packages still on the barrel.

## Acceptance criteria

- [ ] `git grep -l 'from "@blazetrails/ruby-compat"' -- <each package>/lib` is empty for every package above, outside generator templates and `import type`.
- [ ] Each import names the owning subpath from `scc-map.json`. A `declare module "@blazetrails/ruby-compat"` augmentation that cannot move (the `NetModule` ones in `mail` and `net-smtp`, per the 0192 story) is listed in the PR body.
- [ ] The packages are added to the enrolled list of `restrict-bare-ruby-compat-import-in-package-lib`.
- [ ] `pnpm typecheck` and each package's own tests pass; `pnpm tsx scripts/boot-graph/measure.mts` does not raise ruby-compat's count.

## Notes

Mechanical: an import rewrite per file, no behaviour change. Re-count before starting; the tree moves.
