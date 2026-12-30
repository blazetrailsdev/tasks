---
title: "scaffold-override-options-in-the-place-of-a-block"
status: done
updated: 2026-12-30
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12087
claim: "2026-12-30T21:19:40Z"
assignee: "app-parity-schema-level-applies-app-inflections"
blocked-by: null
closed-reason: null
---

## Context

`ScaffoldedFile#parameters` in `packages/app-parity/lib/scaffold.ts` writes a `&block` as the last
parameter and keywords as a trailing options object. If an override puts its options object where the
overridden method has its block, the two types share nothing and `tsc` reports TS2416. For

```ruby
class Memory
  def run(&block) = 1
end
class SharedMemory < Memory
  def run(force: false, &block) = 1
end
class CloudMemory < Memory
  def run(reason:) = 1
end
```

the base is `run(block?: (...args: unknown[]) => unknown)`, and the overrides are
`run({ force = false }: { force?: unknown } = {}, block?: …)` and `run({ reason }: { reason: unknown })`.
The `..._rest: unknown[]` that `isOutgrown` adds to a base does not help: the position exists in both
lists. `docs/porting/override-arity.md` holds the settled forms for ported code.

## Acceptance criteria

- The files of the example typecheck, and each method still names every parameter of its Ruby method.
- `packages/app-parity/test/scaffold.test.ts` covers an optional and a required keyword against a
  block, and fails without the change.
