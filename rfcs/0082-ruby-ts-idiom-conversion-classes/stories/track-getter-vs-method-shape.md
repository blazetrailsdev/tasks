---
title: "Decide getter or method for every zero-arg Ruby method, and list the ports that break the rule"
status: ready
updated: 2026-07-27
rfc: "0082-ruby-ts-idiom-conversion-classes"
packages: ["parity"]
cluster: null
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

A Ruby zero-arg method can port as a `get` accessor or as a `()` method, and the choice changes every call site. Half of the rule is written: `docs/porting/attribute-readers.md` says an `attr_reader`-shaped reader ports as an accessor property. Nothing says which shape a zero-arg method that computes or has effects takes, `docs/ruby-ts-conventions.md` does not mention the choice, and no gate reports a port that picked the wrong one.

The case that started this, `arel-join-sources-getter-should-be-method`, is done (trails#5631).

## Acceptance criteria

- The rule for every zero-arg Ruby method is in `packages/parity/lib/conventions.ts` and so in the generated `docs/ruby-ts-conventions.md`, and agrees with `docs/porting/attribute-readers.md`.
- The extractors' output gives a list of the members whose shape breaks the rule.
- Each one is fixed or has a story.
