---
title: "trailties generators and commands spell Rails' argument identifiers"
status: in-progress
updated: 2026-12-07
rfc: "0277-enrollment-true-up"
cluster: call-args-naming
packages:
  - "parity"
  - "trailties"
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11219
claim: "2026-12-07T01:24:22Z"
assignee: "call-args-naming-trailties-generators-commands"
blocked-by: null
closed-reason: null
---

## Context

Found by the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`): with every package in `enrollment.callArgsNaming` (`parity.config.ts`, read by `packages/parity/lib/api-compare/lint-call-args.ts:111`), `pnpm parity:api:calls:args` reports these naming rows (`unreceipted <pkg> <file> <tsMethod> <rubyCall> (<identifier>)`), measured at trails `9265476771`:

```text
unreceipted  trailties  command/actions.ts  setApplicationDirectoryBang  exist?  (expandPath)
unreceipted  trailties  command/base.ts  classUsage  new  (read)
unreceipted  trailties  command/base.ts  classUsage  result  (binding)
unreceipted  trailties  commands/credentials.ts  diff  say  (read)
unreceipted  trailties  commands/credentials/credentials-command/diffing.ts  disenrollProjectFromCredentialsDiffing  write  (gsub)
unreceipted  trailties  commands/db/system/change/change-command.ts  perform  start  (argv)
unreceipted  trailties  commands/destroy.ts  perform  invoke  (root)
unreceipted  trailties  commands/generate.ts  perform  invoke  (root)
unreceipted  trailties  commands/restart.ts  perform  mkdir_p  (join)
unreceipted  trailties  commands/restart.ts  perform  touch  (join)
unreceipted  trailties  commands/server.ts  perform  chdir  (root)
unreceipted  trailties  commands/server.ts  perform  print_boot_information  (server)
unreceipted  trailties  commands/unused-routes.ts  viewPath  join  (controllerName)
unreceipted  trailties  commands/unused-routes.ts  viewPath  join  (actionName)
unreceipted  trailties  generators/actions.ts  route  route_namespace_pattern  (namespace)
unreceipted  trailties  generators/active-record/migration/migration-generator.ts  createMigrationFile  migration_template  (migrationTemplate)
unreceipted  trailties  generators/app-base.ts  implyOptions  deduce_implied_options  (map)
unreceipted  trailties  generators/app-base.ts  implyOptions  keys  (impliedOptions)
unreceipted  trailties  generators/base.ts  desc  new  (read)
unreceipted  trailties  generators/base.ts  desc  result  (binding)
unreceipted  trailties  generators/base.ts  hookFor  class_option  (merge!)
unreceipted  trailties  generators/base.ts  defaultGeneratorRoot  join  (baseName)
unreceipted  trailties  generators/base.ts  defaultGeneratorRoot  join  (generatorName)
unreceipted  trailties  generators/bundle-helper.ts  installCommand  exec_bundle_command  (_installCommand)
unreceipted  trailties  generators/tse/controller/controller-generator.ts  copyViewFiles  filename_with_extensions  (action)
unreceipted  trailties  generators/tse/mailer/mailer-generator.ts  copyViewFiles  filename_with_extensions  (action)
unreceipted  trailties  generators/tse/scaffold/scaffold-generator.ts  createRootFolder  join  (controllerFilePath)
unreceipted  trailties  generators/migration.ts  migrationTemplate  new  (binread)
unreceipted  trailties  generators/migration.ts  migrationTemplate  result  (binding)
unreceipted  trailties  generators/trails/app/app-generator.ts  prepareBang  handle_rails_rc!  (drop)
unreceipted  trailties  generators/trails/app/app-generator.ts  railsrc  expand_path  (gsub)
```

## Acceptance criteria

- Every row listed above is gone from `pnpm parity:api:calls:args` with the package enrolled: each TS identifier is renamed to the Rails one (camelCased), or, only where no rename can close it, carries `@missingRailsName <ruby_identifier> — PERMANENT` on the enclosing declaration.
- No enrollment change in this story.
- `pnpm parity:api:calls:args` is green.
