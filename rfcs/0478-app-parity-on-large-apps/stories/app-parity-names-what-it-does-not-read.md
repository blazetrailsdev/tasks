---
title: "The report names the files and methods it does not read"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: extraction
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#12080
claim: "2026-12-30T18:29:38Z"
assignee: "app-parity-counts-duplicate-example-titles"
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

- [ ] The files considered are `**/*.rb`, `**/*.rake`, `config/*.yml` and
      `config/locales/**/*.yml` under the Rails root, without what is under `.git`, `bin`,
      `coverage`, `log`, `node_modules`, `public`, `sorbet`, `storage`, `tmp` and
      `vendor`. Nothing else is: no assets, no JavaScript, no `Gemfile` and no Dockerfile.
      The list is one constant, and the README shows it.
- [ ] A considered file is unread when no level's `paths` match it and no level reads it
      for another purpose, as the `schema` level does `config/database.yml`. A file that a
      level claims and finds no item in, such as one in `spec/support`, is read.
- [ ] The report ends with one line that counts the unread files, by directory, and one
      that counts the methods it skips by name. `--missing` lists both.
- [ ] `--json` has them under `unread` and `skippedMethods`.
- [ ] The score does not change.
- [ ] The README says which files and names are left out, and why.
- [ ] A test covers an app with one unread file of each kind and one file in each ignored
      directory, and an app whose considered files are all read and that defines no
      skipped method, which prints neither line.
