---
title: "actionview-naming-shape-invented-residue"
status: in-progress
updated: 2026-11-30
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10926
claim: "2026-11-30T00:15:32Z"
assignee: "actionpack-naming-shape-invented-residue"
blocked-by: null
closed-reason: null
---

## Context

Residue after the ivar-mirror autofix (`rails-private-jsdoc-autofixes-public-ivar-mirrors`): `pnpm parity:api:naming-shape --list actionview` on 2026-11-29 reports ivarPublic 0 and the rows below (invented / jsProtocol). actionview is already in the gate's `ENROLLED`, so these can only shrink. Paths are relative to each package key's src dir.

```text
  base.ts:47 _compiledMethods → invented, no Rails counterpart
  base.ts:115 _compiledMethods → invented, no Rails counterpart
  base.ts:197 _assigns → invented, base.rb:219
  base.ts:204 _controller → invented, no Rails counterpart
  base.ts:206 _request → invented, no Rails counterpart
  base.ts:208 _config → invented, base.rb:219
  base.ts:210 _defaultFormBuilder → invented, no Rails counterpart
  dependency-tracker/tse-tracker.ts:40 call → jsProtocol, dependency_tracker/erb_tracker.rb:68
  helpers/controller-helper.ts:5 _controller → invented, helpers/controller_helper.rb:12
  helpers/controller-helper.ts:6 _request → invented, helpers/controller_helper.rb:12
  helpers/controller-helper.ts:7 _config → invented, no Rails counterpart
  helpers/controller-helper.ts:8 _defaultFormBuilder → invented, no Rails counterpart
  helpers/form-helper.ts:637 _toPartialPath → invented, no Rails counterpart
  helpers/index.ts:8 _layoutFor → invented, no Rails counterpart
  helpers/translation-helper.ts:22 _scopeKeyByPartialCache → invented, no Rails counterpart
  renderer/abstract-renderer.ts:35 _layoutFor → invented, no Rails counterpart
  template/handlers/tse.ts:67 call → jsProtocol, template/handlers/erb.rb:63
  test-case.ts:56 _testCase → invented, test_case.rb:214
  test-case.ts:127 _helpers → invented, no Rails counterpart
  test-case.ts:141 _helpers → invented, no Rails counterpart
  test-case.ts:143 _helpersForModification → invented, no Rails counterpart
```

## Acceptance criteria

- [ ] Each row is renamed to its Rails name, made TS-private, or receipted with `@noRailsEquivalent` (js-protocol rows: `PERMANENT` citing CLAUDE.md § "A \`?\` or \`\_\` in a name", rule 5).
- [ ] `--list actionview` debt dimensions reach 0.
