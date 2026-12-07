---
title: "test-parser-prism-arm-pairing-enrolls-trailties"
status: closed
updated: 2026-12-07
rfc: "0277-enrollment-true-up"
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
closed-reason: "FALSIFIED: folded into call-args-naming-trailties-rest, shipped by trails#11245"
---

## Context

`vendor/rails/v8.0.5.2/railties/lib/rails/test_unit/test_parser.rb` defines
`TestParser.definition_for` twice: the Prism arm (`:19-24`, under
`if defined?(Prism)`) and a Ripper fallback (`:60-65`) taken only on a Ruby
without Prism. `packages/trailties/lib/test-unit/test-parser.ts` ports the
Prism arm, but the Ruby extractor records the fallback, so with trailties in
`enrollment.callArgsNaming` `pnpm parity:api:calls:args` reports

```text
unreceipted  trailties  test-unit/test-parser.ts  definitionFor  new  (read)
unreceipted  trailties  test-unit/test-parser.ts  definitionFor  new  (path)
```

pairing Ripper's `new(File.read(path), path)` with the port's
`new Range(startLine, endLine)` (the Prism arm's `start_line..end_line`). A
`@missingRailsName read|path — PERMANENT` receipt is rejected as
`receipt-on-convergeable`, and no rename is faithful. The same mispairing is
why `definitionFor` already carries `@missingRailsCall parse — PERMANENT`.
These are the last two rows blocking trailties' enrollment
(call-args-naming-trailties-rest closed the other 20).

## Acceptance criteria

- The Ruby API extractor records the `if defined?(Prism)` arm of
  `test_parser.rb` (the arm the port mirrors), not the Ripper fallback, so the
  two rows above disappear; the now-unneeded `@missingRailsCall parse` receipt
  is removed if stale.
- `trailties` is added to `enrollment.callArgsNaming` in `parity.config.ts`
  and `pnpm parity:api:calls:args` is green.
