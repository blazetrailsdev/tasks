---
title: "activejob-object-serializer-template-at-initialize"
status: closed
updated: 2026-12-11
rfc: "0277-enrollment-true-up"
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
closed-reason: "FALSIFIED: the premise (an unavoidable import cycle) was wrong; @template landed in trails#11362 by seating activejob's class paths per module."
---

## Context

Rails 8.1 `ObjectSerializer#initialize` builds `@template = { Serializers::OBJECT_SERIALIZER_KEY => self.class.name }.freeze` (`vendor/rails/v8.1.4.1/activejob/lib/active_job/serializers/object_serializer.rb:30-33`), and `serialize` merges into it (`:42-44`). `add_serializers SymbolSerializer.instance, ...` (`vendor/rails/v8.1.4.1/activejob/lib/active_job/serializers.rb:106-116`) constructs every instance while `serializers.rb` loads.

In trails, activejob's class paths come from `packages/activejob/lib/constants.generated.ts`, which `index.ts` imports last. So `rbModName(this.constructor)` in a constructor that runs during `serializers.ts` evaluation answers the bare JS name (`BigDecimalSerializer`). Deserialization then fails with "Serializer BigDecimalSerializer is not known". Importing `constants.generated.js` from `serializers.ts` fixes the name, but it closes a module-eval import cycle (`base.ts:131 -> core.ts`) that `pnpm parity:import-cycles` rejects. trails#11362 therefore kept the per-call hash in `serialize`.

## Acceptance criteria

- activejob's class paths are known at module evaluation: enroll activejob in `SEATED_PACKAGES` (`packages/parity/lib/api-compare/class-paths.ts`) so each module seats its own path, or use another mechanism that passes `parity:import-cycles`.
- `ObjectSerializer`'s constructor builds the frozen `_template` and `serialize` returns `merge(this._template, hash)`, as at `object_serializer.rb:30-44`.
- `packages/activejob/test/argument-serialization.test.ts` passes.
