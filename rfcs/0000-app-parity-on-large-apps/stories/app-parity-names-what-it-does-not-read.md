---
title: "The report names the files and methods it does not read"
status: draft
updated: 2026-12-30
rfc: "0000-app-parity-on-large-apps"
cluster: extraction
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Some of an app is left out without a word:

- Ruby outside the globs: `lib/tasks/*.rake`, `db/seeds*`, `config/*.rb` other than
  `application.rb` and `routes.rb`, and any `engines/` or `packs/` directory that no
  `paths` names.
- Files that have no Ruby class but have to be ported: `config/locales/*.yml` and the
  `config/*.yml` that `config_for` reads.
- Methods whose names have no TypeScript counterpart: `def to_h`, `def ==`, `def inspect`
  and `def send` in a model are dropped by `candidatesFor`
  (`packages/app-parity/lib/app-compare.ts:351`, `RUBY_SKIP_GROUPS` in
  `packages/app-parity/lib/ruby-conventions.ts:31`).

Leaving them out of the score may be right. Not saying so means that the user finds out at
the end of the port.

## Acceptance criteria

- [ ] The report ends with one line that counts the files no level reads, by directory,
      and one that counts the methods it skips by name. `--missing` lists both.
- [ ] `--json` has them under `unread` and `skippedMethods`.
- [ ] The score does not change.
- [ ] The README says which files and names are left out, and why.
- [ ] An app with nothing left out prints neither line.
