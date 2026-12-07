---
title: "trailties application, paths and test-unit spell Rails' argument identifiers; trailties enrolls"
status: in-progress
updated: 2026-12-07
rfc: "0277-enrollment-true-up"
cluster: call-args-naming
packages:
  - "parity"
  - "trailties"
deps: ["call-args-naming-trailties-generators-commands"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11245
claim: "2026-12-07T19:24:18Z"
assignee: "call-args-naming-trailties-rest"
blocked-by: null
closed-reason: null
---

## Context

Found by the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`): with every package in `enrollment.callArgsNaming` (`parity.config.ts`, read by `packages/parity/lib/api-compare/lint-call-args.ts:111`), `pnpm parity:api:calls:args` reports these naming rows (`unreceipted <pkg> <file> <tsMethod> <rubyCall> (<identifier>)`), measured at trails `9265476771`:

```text
unreceipted  trailties  application.ts  envConfig  const_get  (upcase)
unreceipted  trailties  application/configuration.ts  loadDatabaseYaml  new  (originalTrailsConfig)
unreceipted  trailties  application/configuration.ts  sessionStore  resolve_store  (sessionStore)
unreceipted  trailties  application/configuration.ts  generateLocalSecret  mkdir_p  (dirname)
unreceipted  trailties  application/configuration.ts  generateLocalSecret  binwrite  (keyFile)
unreceipted  trailties  application/configuration.ts  generateLocalSecret  binread  (keyFile)
unreceipted  trailties  application/default-middleware-stack.ts  _showExceptionsApp  new  (publicPath)
unreceipted  trailties  command.ts  corrections  new  (alternatives)
unreceipted  trailties  engine.ts  isolateNamespace  generate_railtie_name  (name)
unreceipted  trailties  engine.ts  isolateNamespace  underscore  (name)
unreceipted  trailties  engine/configuration.ts  paths  new  (root)
unreceipted  trailties  generators.ts  printGenerators  print_list  (b)
unreceipted  trailties  generators.ts  printGenerators  print_list  (n)
unreceipted  trailties  mailers-controller.ts  findPreferredPart  find_first_mime_type  (format)
unreceipted  trailties  mailers-controller.ts  findPart  find_first_mime_type  (format)
unreceipted  trailties  paths.ts  absoluteCurrent  expand_path  (current)
unreceipted  trailties  paths.ts  expanded  expand_path  (path)
unreceipted  trailties  paths.ts  existentDirectories  directory?  (d)
unreceipted  trailties  test-unit/runner.ts  deriveLineFilters  new  (runnable)
unreceipted  trailties  test-unit/runner.ts  deriveLineFilters  new  (runnable)
unreceipted  trailties  test-unit/test-parser.ts  definitionFor  new  (read)
unreceipted  trailties  test-unit/test-parser.ts  definitionFor  new  (path)
```

## Acceptance criteria

- Every row listed above is gone from `pnpm parity:api:calls:args` with the package enrolled: each TS identifier is renamed to the Rails one (camelCased), or, only where no rename can close it, carries `@missingRailsName <ruby_identifier> — PERMANENT` on the enclosing declaration.
- `trailties` is added to `enrollment.callArgsNaming` once `call-args-naming-trailties-generators-commands` has landed.
- `pnpm parity:api:calls:args` is green.
