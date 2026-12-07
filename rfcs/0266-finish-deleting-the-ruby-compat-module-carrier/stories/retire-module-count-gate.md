---
title: "Retire the parity:modules gate and its mark files"
status: done
updated: 2026-12-07
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11223
claim: "2026-12-07T13:03:04Z"
assignee: "retire-module-count-gate"
blocked-by: null
closed-reason: null
---

## Context

trails#11215 deleted ruby-compat's `Module` carrier class. CLAUDE.md § "A Ruby module is a JS object or a JS class" says the `pnpm parity:modules` gate (`packages/parity/lib/module-count.ts`) and every `parity/module-count-mark.json` are "deleted with the class". One mark is left: `packages/activerecord/parity/module-count-mark.json` holds `superMethod: 1`. That count is a false positive. `packages/activerecord/lib/attribute-methods.ts:118` calls `method.superMethod()`, which is Ruby's `Method#super_method` (`vendor/ruby/v3.3.11/proc.c`, `method_super_method`) on a ruby-compat method object, not the deleted carrier's `superMethod`.

## Acceptance criteria

- Delete `packages/parity/lib/module-count.ts`, its test (`packages/parity/test/module-count.test.ts`), the `parity:modules` script, its CI step and every `module-count-mark.json`.
- Remove the `Module` counting from `extract-ts-api.ts` and `package-summary` if it is only there for this gate.
- Update the CLAUDE.md paragraph on `pnpm parity:modules` to say the gate is retired.
