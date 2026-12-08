---
title: "trailties-test-generators-railties-application-orm-files"
status: in-progress
updated: 2026-12-08
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11257
claim: "2026-12-08T11:55:46Z"
assignee: "trailties-boot-loads-actionview-after-activerecord"
blocked-by: null
closed-reason: null
---

## Context

Split from `trailties-test-generators-lookup-namespace-nesting`, whose PR ported
`vendor/rails/v8.0.5.2/railties/test/generators_test.rb:114` "find by namespace in subfolder" and `:159`
"rails generators does not show active record hooks" (and converged `Generators.hidden_namespaces`,
`railties/lib/rails/generators.rb:134-160`, and `print_list`'s `base.camelize`, `rails/command/behavior.rb:23-32`).
Still unported, all Miss:

- `vendor/rails/v8.0.5.2/railties/test/railties/generators_test.rb:124` "assert file with special characters" (1). The file's seven engine-namespacing tests (`:58-122`) are in `trailties-test-railties-generators-engine-namespacing`, because a generated engine cannot run `bin/trails g` yet.
- `vendor/rails/v8.0.5.2/railties/test/application/generators_test.rb` (8). Of these, `:226` "generators with after_generate callback" is ported under `// BLOCKED: test-unit-scaffold-generator-renders-through-template`, because trails' test-unit scaffold generator writes its test files with `createFile` rather than `template` (`test_unit/scaffold/scaffold_generator.rb:21-29`).
- `vendor/rails/v8.0.5.2/railties/test/generators/generator_test.rb` (2)
- `vendor/rails/v8.0.5.2/railties/test/generators/orm_test.rb` (2)

## Acceptance criteria

- [ ] Each test is ported under its Rails name and body into the mirrored `packages/trailties/test/...` file and passes.
- [ ] No Miss left in `pnpm parity:test -- --package trailties` for the three application/generators files, or for `railties/generators_test.rb:124`.
