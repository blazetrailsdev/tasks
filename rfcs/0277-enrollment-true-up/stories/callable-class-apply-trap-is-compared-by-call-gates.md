---
title: "callable-class-apply-trap-is-compared-by-call-gates"
status: in-progress
updated: 2026-12-09
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11291
claim: "2026-12-09T13:07:56Z"
assignee: "callable-class-apply-trap-is-compared-by-call-gates"
blocked-by: null
closed-reason: null
---

## Context

Ruby keeps a class and a module method of the same name apart: `ChunkyPNG::Dimension` is a class and `ChunkyPNG.Dimension(*args)` a module method (`vendor/chunky_png/v1.4.0/lib/chunky_png/dimension.rb:31-38`, class at `:68`; `point.rb:32-39`, class at `:74`). trails ports that as a callable class, ratified by the operator on 2026-12-08 (CLAUDE.md, "A class and a method of one name are a callable class"): `const F = new Proxy(Klass, { apply })`, exported under the class's name (`packages/chunky-png/lib/dimension.ts`, `packages/chunky-png/lib/point.ts`).

`packages/parity/lib/api-compare/callable-class.ts` (`isExportedAsCallableClass`) makes the extractor see the class, but `extract-ts-api.ts` never reads the `apply` trap. `self.Dimension` / `self.Point` are credited by name only, so `parity:api:calls`, `:calls:args`, `:params` and the arm gates compare nothing for those two bodies (`calls.compared` is 0 for both in `api-comparison.json`).

## Acceptance criteria

- `extract-ts-api.ts` records the `apply` trap of a callable class as the module method of that name on the owning module (`ChunkyPNG.Dimension`, `ChunkyPNG.Point`), with its call set, call arguments and arms.
- The trap's `(_target, _thisArg, args)` list is read as Ruby's `*args`, so `parity:api:params` compares it.
- `parity:api:calls`, `:calls:args` and `:arms:throws` compare both bodies against `dimension.rb:31-38` and `point.rb:32-39`; any mismatch they surface is converged in the port, not baselined.
- A unit test beside `packages/parity/test/api-compare/callable-class.test.ts` pins the extraction.
