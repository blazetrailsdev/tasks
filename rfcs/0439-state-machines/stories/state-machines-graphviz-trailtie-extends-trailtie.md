---
title: "The state-machines-graphviz trailtie extends Trailtie and is loaded only under Trails"
status: draft
updated: 2026-12-27
rfc: "0439-state-machines"
cluster: null
packages: ["state-machines-graphviz"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/state-machines-graphviz/v0.3.0/lib/state_machines/graphviz.rb:31` is `require 'state_machines/tasks/railtie' if defined?(Rails)`, and `lib/state_machines/tasks/railtie.rb` is `class Railtie < Rails::Railtie` with a `rake_tasks` block and no guard.

The port moves the guard into the class. `packages/state-machines-graphviz/lib/graphviz.ts:9` imports `./tasks/trailtie.js` always, and `packages/state-machines-graphviz/lib/tasks/trailtie.ts:8` extends `Trails?.Trailtie ?? Object`, then wraps its body in an `if` receipted `@inventedArm if — PERMANENT`. `parity:api` reports the superclass as mismatched (inheritance 1/2). `@blazetrails/trailties` is an optional peer dependency, so a static import of it from the entry point would break an app without it.

## Acceptance criteria

- [ ] `graphviz.ts` loads the trailtie only where `Trails` is defined, as `graphviz.rb:31` does.
- [ ] `trailtie.ts` extends `Trailtie` imported from `@blazetrails/trailties/trailtie`, with no guard and no `@inventedArm` receipt.
- [ ] The package still loads without `@blazetrails/trailties`, and its superclasses are at 2/2.
