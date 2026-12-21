---
title: "rb-f-require-file-evaluates-a-natively-imported-file-twice"
status: draft
updated: 2026-12-21
rfc: "0348-ruby-compat"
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

`rbFRequireFile` (`packages/ruby-compat/lib/load.ts:297`, `Kernel#require` of a file, `vendor/ruby/v3.3.11/load.c:1236`) loads a found file through `rbFLoad` (`load.ts:194`), which calls `loadIseqEval(path, true)`, the `Kernel#load` arm. That arm imports the file under a fresh `?N` URL, so a file that is also reached by a native ES `import` (its plain URL) is evaluated a second time, as a separate module instance.

Observed in trails#11671: `require APP_PATH` in `trailties/lib/command/actions.ts` ported as `rbFRequireFile(APP_PATH)` evaluated `config/application.ts` twice, because `config/environment.ts` imports it natively. The second `Application` subclass's Zeitwerk loader was never set up, and `bin/trails initializers -e production` raised `Zeitwerk::SetupRequired` from the finisher's `eager_load!`. trails#11671 calls `loadIseqEval(APP_PATH)` (the `require` arm, `load.c:744`, evaluated once under the plain URL) at those sites instead.

Ruby's `require` evaluates a feature once (`require_internal`, `load.c:1236`); it never re-evaluates a file `load` has not been asked to.

## Acceptance criteria

- [ ] `rbFRequireFile` evaluates a file it finds through the `require` arm (once, under its plain URL), so a file also imported natively is one module instance, and still seats its constant-named exports on `TopLevel`.
- [ ] A ruby-compat test requires a file a sibling module has already imported natively and asserts one evaluation.
- [ ] trailties' `require APP_PATH` / `ENGINE_PATH` sites (`command/actions.ts`, `commands/dbconsole.ts`, `server/boot.ts`) move to `rbFRequireFile`, and `bin/trails initializers -e production` in a generated app still boots.
