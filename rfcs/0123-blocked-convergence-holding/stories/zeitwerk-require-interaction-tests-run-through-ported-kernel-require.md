---
title: "Run TestRequireInteraction through the ported Kernel#require and compare core_ext/kernel.rb"
status: draft
updated: 2026-12-02
rfc: "0123-blocked-convergence-holding"
cluster: null
packages: ["zeitwerk"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#9948 and trails#11012 ported both arms of Zeitwerk's `Kernel#require`
decoration (`vendor/zeitwerk/v2.7.3/lib/zeitwerk/core_ext/kernel.rb:22-41`):
`packages/zeitwerk/lib/core-ext/kernel.ts` `require` is the Ruby body line for
line, seated as `Kernel.require`, with `zeitwerkOriginalRequire` the
`alias_method` (`kernel.rb:16`). Two records still say the decoration is not
ported:

- `packages/zeitwerk/test/require-interaction.test.ts` parks 11 of
  `TestRequireInteraction`'s 12 tests
  (`vendor/zeitwerk/v2.7.3/test/lib/zeitwerk/test_require_interaction.rb:15-210`)
  as `it.skip` under `PERMANENT-SKIP: names the Kernel#require decoration ...
an ES import does not pass through it`. Only "a required top-level file is
  still detected as autoloadable" (`:54`) runs. The tests call `require`
  explicitly, which is `Kernel.require` in trails, so the premise no longer
  holds for them: "our decorated require returns true or false as expected"
  (`:15`), "autoloading makes require idempotent even with a relative path"
  (`:46`), "require autovivifies as needed" (`:79`), the two "files deep down
  the current visited level" tests (`:95`, `:103`), "require works well with
  explicit namespaces" (`:116`), "you can autoload yourself in a required
  file" (`:128`) and the two "does not autovivify while loading an explicit
  namespace" tests (`:147`, `:180`).
- `SCOPED_SKIP_GROUPS` in `scripts/parity/conventions.ts` (the row with
  `rubyFiles: ["core_ext/kernel.rb", "core_ext/module.rb"]`, names `require`
  and `const_added`) skips `require` for `core_ext/kernel.rb` with the reason
  "`Kernel#require` decorations are not ported ... PERMANENT", so
  `parity:api`, `parity:api:calls` and the arm gates do not compare the ported
  body. `const_added` (`core_ext/module.rb`) is still unported and its skip
  stands.

The closed story `zeitwerk-require-foreign-file-arm` (RFC 0213) recorded the
skip as the settled state; that close predates the port.

## Acceptance criteria

- Each `TestRequireInteraction` test whose body goes through an explicit
  `require` runs in `require-interaction.test.ts` under its Rails name, with
  the Ruby body's assertions. A test that still cannot run names the specific
  missing piece in its skip line: the two `(Pathname)` tests (`:30`, `:66`)
  if `Kernel.require` takes no `Pathname`, and any test whose fixture file
  body autoloads a constant synchronously while the module evaluates
  (packages/zeitwerk/CLAUDE.md, "A namespace's body reaches its own children
  by ES import").
- A failure one of the un-skipped tests exposes is fixed in `require` or the
  loader, not in the test.
- `require` leaves the `core_ext/kernel.rb` scoped skip, and
  `core-ext/kernel.ts` `require` is compared against `kernel.rb:22-41` by
  `parity:api`, `parity:api:calls` and `parity:api:calls:args`; the
  `const_added` skip for `core_ext/module.rb` keeps its own row.
