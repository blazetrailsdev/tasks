---
title: "Pundit's Trailtie extends Trails.Trailtie by name"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

Surfaced in trails#11845, which fixed the same shape in `packages/letter-opener/lib/trailtie.ts`.

`vendor/pundit/v2.5.2/lib/pundit/railtie.rb:5` is `class Railtie < Rails::Railtie`.
`packages/pundit/lib/trailtie.ts:5-8` extends a local alias instead:

```ts
const Trails = TopLevel.Trails as unknown as typeof TopLevelTrails | undefined;
const BaseTrailtie = (Trails?.Trailtie ?? Object) as typeof TrailsTrailtie;

export class Trailtie extends BaseTrailtie {
```

`pnpm parity:api --package pundit` reports inheritance 9/10. The one mismatch in
`api-comparison.json` is `Pundit::Railtie`: `rubySuper: "Railtie"`,
`tsSuper: "BaseTrailtie"`, `reason: "super-mismatch"`. The comparer matches a
superclass by name, so the alias is never credited.

Converged shape: `export class Trailtie extends Trails.Trailtie`, as in
`packages/letter-opener/lib/trailtie.ts:15-18`, where the namespace const holds
`{ Trailtie: TrailsTrailtie ?? Object }`. Pundit's body also reads
`Trails.RAILS_VERSION` and `Trails.root()`, so those reads must still reach the
real `Trails` object.

## Acceptance criteria

- `packages/pundit/lib/trailtie.ts` declares `extends Trails.Trailtie`, and no `BaseTrailtie` alias remains.
- `pnpm parity:api --package pundit` reports inheritance 10/10, with no comparer or allowlist change.
- Importing the file still works with no `Trails` constant, and with a `Trails` that has no `Trailtie`.
- The `pundit.stats_directories` initializer still registers both directories in a booted app.
