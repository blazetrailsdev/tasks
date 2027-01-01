---
title: "listen-kernel-pathname-call-args"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

`call-args-naming-actionview-listen-enroll` enrolled actionview in `callArgsNaming`; listen keeps three `naming` rows in `packages/listen/lib/queue-optimizer.ts` (`_reinterpretRelatedChanges` once, `isEditorModified` twice), each a `silenced?` call whose Ruby argument is `Pathname(path)` (`vendor/listen/*/lib/listen/queue_optimizer.rb:98`, `:124`). The port now passes `new Pathname(path)`, which the extractor records as `ref:constructor` against Ruby's `ref:Pathname`.

Ruby's `Kernel#Pathname` (`path_f_pathname`, `vendor/ruby/v3.3.11/ext/pathname/pathname.c`) answers its argument when it is already a Pathname and `Pathname.new(arg)` otherwise. ruby-compat (`packages/ruby-compat/lib/pathname.ts`) ports only the class. A class and a method of one name is CLAUDE.md § "A class and a method of one name are a callable class" (`ChunkyPNG.Dimension`).

## Acceptance criteria

- ruby-compat exports `Pathname` as a callable class whose `apply` trap is `path_f_pathname`'s body; `new Pathname(x)` keeps working.
- listen's three call sites call `Pathname(path)`; `packages/listen/parity.config.ts` has no `exempt` entry, the `callArgsNaming` pin in `packages/parity/test/config.test.ts` drops `listen`, and `pnpm parity:api:calls:args` is green.
