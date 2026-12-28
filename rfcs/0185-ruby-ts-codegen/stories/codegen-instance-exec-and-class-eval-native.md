---
title: "Generated instance_exec, class_eval and block super go native"
status: closed
updated: 2026-12-28
rfc: "0185-ruby-ts-codegen"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: 1
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Obsolete: the generator this story serves is not on trails main (checked at 296bd62ad9): scripts/codegen and its runtime-shim.ts do not exist there. The generator PR trails#9004 was closed unmerged on 2026-11-06 and the pilot PR trails#9005 on 2026-10-25, and codegen-ir-generator-as-built was closed on 2026-12-20 as abandoned."
---

## Context

Ruby's `instance_exec`, `instance_eval`, `class_eval` and `super` from a block lower in the codegen generator to generated-runtime shim helpers: `jsInstanceExec`, `jsInstanceEval`, `jsClassEval` and `rbCallSuper` (`scripts/codegen/src/runtime-shim.ts`). The repo owner ruled that no generated runtime ships.

The Ruby sources are:

- `BasicObject#instance_exec` is `rb_obj_instance_exec` (`vendor/ruby/v3.3.11/vm_eval.c:2089`);
- `Module#class_eval` / `module_eval` is `rb_mod_module_eval` (`vm_eval.c:2128`); ruby-compat's `Module#moduleEval` (`include.ts`) covers a ruby-compat `Module` but not a JS class;
- `super` from inside a block is `rb_call_super` (`vm_eval.c:366`); ruby-compat's `superMethod` resolves the next method in the chain.

With a block (not a string), `instance_exec` is natively `fn.call(obj, ...args)` on a non-arrow function. The generator should emit that, and give `class_eval` with a block the existing `moduleEval` or `fn.call(klass)`.

## Acceptance criteria

- [ ] The generator emits `fn.call(obj, ...args)` for block-form `instance_exec` / `instance_eval`, the existing `moduleEval` / `fn.call(klass)` for block-form `class_eval`, and the existing `superMethod` for `super` in a block.
- [ ] Anything left that needs a new ruby-compat port gets one, with the `vm_eval.c` citation and tests.
- [ ] `jsInstanceExec`, `jsInstanceEval`, `jsClassEval` and `rbCallSuper` are deleted from `runtime-shim.ts`.
