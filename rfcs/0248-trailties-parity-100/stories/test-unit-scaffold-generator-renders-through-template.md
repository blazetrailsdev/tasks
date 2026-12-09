---
title: "test-unit-scaffold-generator-renders-through-template"
status: in-progress
updated: 2026-12-09
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11284
claim: "2026-12-09T01:20:51Z"
assignee: "test-unit-scaffold-generator-renders-through-template"
blocked-by: null
closed-reason: null
---

## Context

Rails' `TestUnit::Generators::ScaffoldGenerator#create_test_files` (`vendor/rails/v8.0.5.2/railties/lib/rails/generators/test_unit/scaffold/scaffold_generator.rb:21-29`) calls `template "functional_test.rb"` / `"api_functional_test.rb"` / `"system_test.rb"` from its `templates/` directory. That goes through `NamedBase#template` (`named_base.rb:23-27`), which records each file with `Rails::Generators.add_generated_file`.

trails' port (`packages/trailties/lib/generators/test-unit/scaffold/scaffold-generator.ts`, `createTestFiles`) instead calls `createFile(path, TEMPLATES[...].call(this))` over 242 lines of inline template functions in `scaffold/templates.ts`. So `test/controllers/*-controller.test.ts` and `test/system/*.test.ts` are never handed to `after_generate` callbacks.

`railties/test/application/generators_test.rb:226` "generators with after_generate callback" is ported in `packages/trailties/test/application/generators.test.ts` under `// BLOCKED: test-unit-scaffold-generator-renders-through-template`. Un-skipped, it fails only because those two files are missing from the callback's list (verified 2026-12-08).

## Acceptance criteria

- [ ] `templates.ts` is replaced by `templates/functional-test.ts.tt`, `api-functional-test.ts.tt` and `system-test.ts.tt`, and `createTestFiles` calls `this.template(...)` with Rails' arguments.
- [ ] Each existing `scaffold-generator.test.ts` / `scaffold-controller-generator.test.ts` assertion on the generated test files still passes.
- [ ] "generators with after_generate callback" is un-skipped and passes.
