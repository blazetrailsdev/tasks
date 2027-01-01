---
title: "error-manifest-throws-on-a-raise-in-a-class-level-block"
status: draft
updated: 2027-01-01
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm lint` and `pnpm lint:files` stop before ESLint runs. `prelint` (`package.json:25`) runs
`scripts/build-rails-error-manifest.ts`, which throws at line 142:

```text
vendor/rails/v8.1.4.1/activesupport/lib/active_support/json/encoding.rb: bare raise of SystemStackError outside any method
```

The raise is `raise SystemStackError if count == 0` (`activesupport/lib/active_support/json/encoding.rb:175`). It is
in the block that the class body passes to `::JSON::Coder.new`, so no `def` encloses it, and
`classLevelBareRaises` (`packages/parity/lib/rails-bare-raises.ts:62`) has no owner for it.

CI does not see this. Its lint jobs call `pnpm run lint:shard` (`.github/workflows/ci.yml:322`), which has no
`prelint`. Found while shipping trails#12173, and run again after it merged. The workaround was
`pnpm exec eslint <files>`.

## Acceptance criteria

- [ ] `pnpm tsx scripts/build-rails-error-manifest.ts` succeeds on the vendored Rails, and `pnpm lint:files <file>`
      reaches ESLint.
- [ ] A raise in a block that a class body passes is recorded, or skipped by a rule that names that case. A raise
      written directly in a class body still fails.
- [ ] A unit test covers both, and fails on the code before the fix.
- [ ] CI runs the manifest builder against the vendored Rails, so a source bump that breaks it is caught there.
