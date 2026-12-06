---
title: "thor and rake spell Rails' argument identifiers and enroll"
status: in-progress
updated: 2026-12-06
rfc: "0277-enrollment-true-up"
cluster: call-args-naming
packages:
  - "parity"
  - "rake"
  - "thor"
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11204
claim: "2026-12-06T21:02:23Z"
assignee: "call-args-naming-thor-rake"
blocked-by: null
closed-reason: null
---

## Context

Found by the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`): with every package in `enrollment.callArgsNaming` (`parity.config.ts`, read by `packages/parity/lib/api-compare/lint-call-args.ts:111`), `pnpm parity:api:calls:args` reports these naming rows (`unreceipted <pkg> <file> <tsMethod> <rubyCall> (<identifier>)`), measured at trails `9265476771`:

```text
unreceipted  rake  application.ts  displayExceptionBacktrace  collapse  (backtrace)
unreceipted  rake  application.ts  rakeRequire  load_rakefile  (fullPath)
unreceipted  rake  application.ts  glob  glob  (tr)
unreceipted  rake  file-task.ts  isNeeded  out_of_date?  (mtime)
unreceipted  rake  name-space.ts  tasks  tasks_in_scope  (scope)
unreceipted  rake  task-manager.ts  defineTask  to_a  (scope)
unreceipted  rake  task-manager.ts  inNamespace  new  (scope)
unreceipted  rake  task-manager.ts  inNamespace  new  (scope)
unreceipted  rake  thread-pool.ts  future  stat  (objectId)
unreceipted  rake  thread-pool.ts  processQueueItem  stat  (objectId)
unreceipted  rake  thread-pool.ts  startThread  stat  (count)
unreceipted  rake  thread-pool.ts  startThread  stat  (objectId)
unreceipted  rake  thread-pool.ts  startThread  stat  (count)
unreceipted  thor  actions/directory.ts  executeBang  join  (gsub)
unreceipted  thor  base.ts  classOptions  build_options  (classOptions)
unreceipted  thor  base.ts  allCommands  from_superclass  (constructor)
unreceipted  thor  base.ts  start  dispatch  (dup)
unreceipted  thor  base.ts  buildOption  new  (merge!)
unreceipted  thor  base.ts  basename  basename  (PROGRAMNAME)
unreceipted  thor  command.ts  run  handle_argument_error?  (caller)
unreceipted  thor  command.ts  run  handle_no_method_error?  (caller)
unreceipted  thor  command.ts  isHandleArgumentError  sans_backtrace  (backtrace)
unreceipted  thor  parser/arguments.ts  split  new  (size)
unreceipted  thor  shell/basic.ts  lookupColor  const_get  (upcase)
unreceipted  thor  shell/color.ts  setColor  const_get  (upcase)
unreceipted  thor  shell/table-printer.ts  print  format_cell  (size)
unreceipted  thor  thor.ts  methodOptions  build_options  (methodOptions)
unreceipted  thor  thor.ts  dispatch  new  (size)
```

## Acceptance criteria

- Every row listed above is gone from `pnpm parity:api:calls:args` with the package enrolled: each TS identifier is renamed to the Rails one (camelCased), or, only where no rename can close it, carries `@missingRailsName <ruby_identifier> — PERMANENT` on the enclosing declaration.
- `thor` and `rake` are added to `enrollment.callArgsNaming` in `parity.config.ts`.
- `pnpm parity:api:calls:args` is green.
