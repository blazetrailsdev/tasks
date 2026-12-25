---
title: "parity explain places a finding by its class"
status: in-progress
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11864
claim: "2026-12-25T20:44:41Z"
assignee: "artifact-staleness-trips-on-a-directory-mtime"
blocked-by: null
closed-reason: null
---

## Context

`parity explain` (`packages/parity/lib/explain.ts`) places a finding by the class its artifact row names (`tsClass` or `rubyModule`), on the Ruby and the TypeScript side. trails#11827 did that for `calls`, `calls:args`, `params`, `blocks` and `predicates`. Its review reproduced two cases that are still wrong:

- **Two classes of one file share a finding.** `baselined` finds the compared pairs of a baseline row by `rubyName` and `call`, then takes `ports[0]`. With `MigrationError#initialize` and `Migrator#initialize` both omitting a call, `parity explain calls activerecord migration.ts initialize` prints `migration.ts:124` twice, and `migration.rb:11` with `:1430` twice. For an `args` row it also ignores `rubyArgs`, so a finding can take the class of another call site.
- **`arms:throws` has no class.** A row of `call-skeletons.json` names it in `rubyOwner` and `tsOwner`, which nothing in `explain.ts` reads. A finding on `Migrator#initialize` prints every `initialize` of `migration.rb`, and `migration.ts:124`, the constructor of `MigrationError`.

## Acceptance criteria

- [ ] `parity explain` prints one result per compared pair, each with its own Ruby and TypeScript line, where two classes of a file share a `calls` or `calls:args` finding.
- [ ] A `calls:args` finding is matched to its pair by `rubyArgs` too.
- [ ] An `arms:throws` finding on `Migrator#initialize` prints `migration.rb:1430` and the line of `Migrator`'s constructor.
- [ ] A test covers each case.
