---
title: "File.expandPath accepts a Pathname, so generate/destroy pass Command.root unconverted"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["trailties", "thor"]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Ruby's `File.expand_path` accepts any object answering `to_path`, so Rails passes a `Pathname`
straight through: `generate_command.rb:26` / `destroy_command.rb:25` hand `Rails::Command.root`
(a Pathname) to Thor's `destination_root=` (`vendor/thor/v1.3.2/lib/thor/actions.rb`,
`File.expand_path(root || "")`). ruby-compat's `File.expandPath` (`packages/ruby-compat/src/file.ts:1059`)
is typed `fileName: string`, so `packages/trailties/src/commands/generate.ts` and `destroy.ts`
write `root()?.toString()`.

## Converged so far

Checked against trails `b93373ccb0` on 2026-12-01.

- `File.expandPath` takes `string | { toPath(): string }` for both arguments and reads them through `rbGetPath` (`packages/ruby-compat/lib/file.ts:1125-1129`).

## Acceptance criteria

- [ ] Thor's `destinationRoot` setter (`packages/thor/lib/actions.ts:174`) and `Generators.invoke`'s `destinationRoot` option accept a `Pathname`.
- [ ] `packages/trailties/lib/commands/generate.ts:34` and `destroy.ts:31` pass `root()` unconverted; both still write `root()?.toString()`.
