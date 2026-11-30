---
title: "USR2 restart re-reads config/puma.ts as Puma's exec does"
status: done
updated: 2026-11-30
rfc: "0251-clustered-serving"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: 2
pr: trails#10939
claim: "2026-11-30T13:13:38Z"
assignee: "puma-config-env-specific-and-config-flag"
blocked-by: null
closed-reason: null
---

## Context

`packages/rackup/lib/cluster.ts` `restart()` re-runs `boot()` with the
`this.options` captured at startup. Puma's `Launcher#restart!` `Kernel.exec`s,
so the new process reads `config/puma.rb` again, and a change to `workers` or
`plugin` takes effect on USR2. In trails a config change needs a full stop and
start.

## Acceptance criteria

- On USR2 the primary loads `config/puma.ts` again (`DSL#loadFrom`) before `boot()`, and the new `workers` / `plugins` apply.
- A trails test edits a fixture config between boots and checks the new worker count.
