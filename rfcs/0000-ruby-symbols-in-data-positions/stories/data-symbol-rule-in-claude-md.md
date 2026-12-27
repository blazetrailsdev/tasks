---
title: "State the data-position Symbol rule in CLAUDE.md and the package guides"
status: draft
updated: 2026-12-27
rfc: "0000-ruby-symbols-in-data-positions"
cluster: rule-and-tooling
packages: ["ruby-compat", "msgpack", "hashie"]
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

CLAUDE.md, "A Ruby Symbol is a JS string, never a JS `Symbol`", forbids what this RFC asks for, and a
reviewer applies it. The rule has to change before the sweeps. It is repeated in
`packages/ruby-compat/lib/symbol.ts`, `packages/ruby-compat/README.md` ("Core classes are class
objects; `Symbol` is seated but classifies nothing"), `packages/msgpack/CLAUDE.md` ("A `:`-prefixed
String packs as a Symbol") and `packages/hashie/CLAUDE.md` ("A Symbol key keeps its colon").

## Acceptance criteria

- [ ] CLAUDE.md states the three positions of the RFC's Design section, with one example each.
- [ ] The msgpack and hashie sections state the new rule, and say which ruling each one replaces.
- [ ] `docs/claude-md-decision-history.md` records why the colon form was chosen (trails#6004) and why it is unsafe for data.
- [ ] RFC 0149's bare option keys are restated as unchanged.
