---
title: "Read a concern's module ClassMethods like class_methods do"
status: in-progress
updated: 2026-12-27
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11919
claim: "2026-12-27T03:18:51Z"
assignee: "gem-registry-lists-vitest-matchers-spec-gems"
blocked-by: null
closed-reason: null
---

## Context

A concern may write its class methods as `module ClassMethods` instead of
`class_methods do`. Rails treats them alike: `append_features` runs
`base.extend const_get(:ClassMethods) if const_defined?(:ClassMethods)`
(`activesupport/lib/active_support/concern.rb:137`), and `class_methods` only opens
that same module (`concern.rb:210-212`).

`packages/app-parity` handles only the block form:

- `ScaffoldedFile#moduleFor` (`lib/scaffold.ts`) writes the nested module as its own
  `export const ClassMethods = defineModule({...})` and never extends the includer,
  so the class methods do not reach the model.
- `isPorted` (`lib/app-compare.ts`) reads members of a TS `ClassMethods` as static and
  the Ruby rows of `Taggable::ClassMethods` as instance methods, so the report lists
  `Taggable::ClassMethods#tagged_with` as missing from a file that has it.

Converged shape: the output `class_methods do` gives, an exported `ClassMethods` object
and `extend(base, ClassMethods)` in the `[included]` hook.

## Acceptance criteria

- A concern with `module ClassMethods` scaffolds to the same file as one with
  `class_methods do`, and its class methods work on a class that includes it.
- The api surface matches those methods in a scaffolded port and in one written by hand.
- A concern that has both forms gets one `ClassMethods`.
