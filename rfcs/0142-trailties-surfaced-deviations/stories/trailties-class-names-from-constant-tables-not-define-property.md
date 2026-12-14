---
title: "trailties: drop hand-set class names where a constant table row exists"
status: draft
updated: 2026-12-09
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11284 moved the framework railties hosted in `packages/trailties/lib/trailties/` onto generated
constant tables. 35 `Object.defineProperty(X, "name", { value: "…" })` calls are left elsewhere under
`packages/trailties/lib` (verified 2026-12-08), most on generators: e.g.
`generators/test-unit/scaffold/scaffold-generator.ts` sets `"TestUnit::Generators::ScaffoldGenerator"`
(`vendor/rails/v8.0.5.2/railties/lib/rails/generators/test_unit/scaffold/scaffold_generator.rb:8`) although
the file already imports `constants.test-unit-scaffold-scaffold-generator.generated.js`, which carries the
same path. A hand-set `name` is a second source for a Ruby path the table owns (root CLAUDE.md,
"Constant lookup is an import or a registry": hand-written code reaches a Ruby name only through
`rbModName` / `rbInspect`).

## Acceptance criteria

- [ ] No `Object.defineProperty(…, "name", …)` naming a Ruby class path is left under `packages/trailties/lib`;
      each class answers its path through its generated table row.
- [ ] Every reader that relied on the JS `.name` (messages, `inspect`, namespace derivation) reads `rbModName`.
