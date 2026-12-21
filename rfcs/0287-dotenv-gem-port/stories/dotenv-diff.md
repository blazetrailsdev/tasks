---
title: "Port Dotenv::Diff and diff_spec.rb"
status: in-progress
updated: 2026-12-21
rfc: "0287-dotenv-gem-port"
cluster: dotenv-core
packages: ["dotenv"]
deps: ["dotenv-package-scaffold-and-parity-enrollment"]
deps-rfc: []
est-loc: 240
priority: null
pr: trails#11646
claim: "2026-12-21T00:04:37Z"
assignee: "dotenv-vendor-gem"
blocked-by: null
closed-reason: null
---

## Context

`vendor/dotenv/v3.2.0/lib/dotenv/diff.rb:1-59` and
`vendor/dotenv/v3.2.0/spec/dotenv/diff_spec.rb:1-49` (20 description-less
examples in four contexts: "no changes", "key added", "key removed", "key
changed", five `it { … }` each over `added`, `removed`, `changed`, `any?` and
`env`).

`Diff` holds two states of `ENV`:

- `initialize(a: snapshot, b: ENV, &block)` (`:16-21`): the default for `a`
  calls the private `snapshot`, `b` defaults to the live `ENV`, the block is
  called with the diff, and an `ensure` re-snapshots `b` when a block was
  given.
- `added` (`:24-26`), `removed` (`:29-31`), `changed` (`:34-38`), `env`
  (`:41-43`), `any?` (`:46-48`).
- Private `snapshot` (`:52-57`): `ENV.to_h.dup.freeze`.

## Acceptance criteria

- [ ] `lib/diff.ts` ports the class. `a` and `b` are plain objects; `b`'s
      default is the live `ENV` mirror, so a write made after construction is
      seen by a blockless diff.
- [ ] The `ensure` arm is a `finally` that runs when the block raises.
- [ ] `changed` compares pairs by value as Ruby's Array difference does, so a
      key whose value is unchanged is not reported, and it answers
      `{ key: [old, new] }`.
- [ ] `env` maps every removed key to `null`.
- [ ] `any?` is `isAny` (or the spelling `docs/ruby-ts-conventions.md` gives
      it), and `pnpm parity:api:predicates` is green.
- [ ] The spec's states use integer values (`{"A" => 1}`); the port accepts
      them without a cast in the test.
- [ ] All 20 examples are in `test/dotenv/diff-spec.test.ts` and `pnpm parity:test`
      credits them under the names `extract-ruby-tests.rb:851` gives a
      description-less example.

## Verification

```sh
pnpm vitest run packages/dotenv/test/dotenv/diff-spec.test.ts
pnpm parity:changed
```
