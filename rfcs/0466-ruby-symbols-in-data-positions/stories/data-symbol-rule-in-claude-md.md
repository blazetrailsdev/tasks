---
title: "Restate the Symbol rule in the package guides and the decision history"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: rule-and-tooling
packages: ["ruby-compat", "msgpack", "hashie"]
deps: ["builder-colon-text-is-a-string"]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11969
claim: "2026-12-27T23:58:57Z"
assignee: "data-symbol-rule-in-claude-md"
blocked-by: null
closed-reason: null
---

## Context

`builder-colon-text-is-a-string` puts the new rule in the root CLAUDE.md. The old one is repeated in
`packages/ruby-compat/lib/symbol.ts`, `packages/ruby-compat/README.md` ("Core classes are class
objects; `Symbol` is seated but classifies nothing"), `packages/msgpack/CLAUDE.md` ("A `:`-prefixed
String packs as a Symbol") and `packages/hashie/CLAUDE.md` ("A Symbol key keeps its colon"). A reviewer
applies those, so they change before the sweeps.

## Acceptance criteria

- [ ] `symbol.ts`'s JSDoc and the ruby-compat README state the data-position rule and link to CLAUDE.md.
- [ ] The msgpack and hashie sections state the new rule, and say which ruling each one replaces.
- [ ] `docs/claude-md-decision-history.md` records why the colon form was chosen (trails#6004) and why it is unsafe for data.
- [ ] RFC 0149's bare option keys are restated as unchanged.
