---
title: "param-names-tell-class-and-instance-homonyms-apart"
status: draft
updated: 2026-12-27
rfc: "0332-parity"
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

`packages/parity/lib/api-compare/compare.ts`, the parameter-name pass (about line 6625 in 0.1.0-alpha0.19), looks up TS candidates by file and method name, so a class method and an instance method of one name share their candidates and their Ruby signatures. A clean alignment with either settles the pair. A renamed parameter on one of them is then not reported.

Seen in the Sidekiq repository (sidekiq#4): renaming the only parameter of such a class method left `parity comparison` green, with `params: 317/317`. The same rename on a method whose name is unique in its file failed the gate.

The shape, which is not reproduced yet as a fixture:

- Ruby: `def self.stamp!(tag = nil)` and `def stamp!(at: Time.now, tag: nil)` in one class.
- TypeScript: `static stampBang(other = null)` and `stampBang({ at, tag })`.

## Acceptance criteria

- [ ] A parity test holds the shape above and reports `tag → other` on the class method.
- [ ] The parameter-name pass compares a class method with class methods, and an instance method with instance methods, when both exist under one name in a file.
- [ ] Any row this adds in trails is converged, not added to a mark.
