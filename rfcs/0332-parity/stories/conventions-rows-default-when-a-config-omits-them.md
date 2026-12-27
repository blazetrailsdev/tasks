---
title: "A parity config may leave out the conventions rows it does not need"
status: draft
updated: 2026-12-27
rfc: "0332-parity"
cluster: packages
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Every field of `ParityConventions` (`packages/parity/lib/config.ts`) is required, and so is `exempt`. A port with no exceptions therefore writes eight empty conventions rows and an empty `exempt`, and passes three tables the engine itself exports back to it. `scripts/parity-standalone/fixture/parity.config.ts` shows all twelve:

```ts
conventions: {
  pathSegmentAliases: {}, rubyFileTsOverrideGroups: [], tsClassRenames: {}, phraseRenames: {},
  rubyOnlyClasses: [], inheritanceSkipClasses: [], arityOverrideGroups: [], scopedSkipGroups: [],
  protocolDefinitionNames: PROTOCOL_DEFINITION_NAMES,
  hookDefinitionNames: HOOK_DEFINITION_NAMES,
  skipGroups: RUBY_SKIP_GROUPS,
  tokenRenames: {},
},
exempt: {},
```

The first repository outside trails (RFC 0409) has the same twelve rows. Only its `tokenRenames` says anything about its port.

## Acceptance criteria

- [ ] A config may leave out any of these rows. Eight default to empty, `exempt` to `{}`, and the last three to the tables in `@blazetrails/parity/ruby-conventions`.
- [ ] A row that is given replaces the default, as now, so trails' own numbers do not change.
- [ ] The standalone fixture leaves out the rows it does not need, and its gates report the same numbers.
