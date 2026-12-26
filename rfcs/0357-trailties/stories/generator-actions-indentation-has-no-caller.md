---
title: "generator-actions-indentation-has-no-caller"
status: draft
updated: 2026-12-26
rfc: "0357-trailties"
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

`pnpm parity:api:dead` reports `indentation` (`packages/trailties/lib/generators/actions.ts:467`), exported and named by nothing. In Rails it is a documented private helper (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/actions.rb:495`) read by `gem` (`:95`, `:100`) and `github` (`:135`, `:138`) to indent Gemfile lines. trails writes `package.json` there, so neither calls it, and `withIndentation` only moves a counter nothing reads.

## Acceptance criteria

- `indentation` is reachable from a generator, as Rails documents, with a test; or it is deleted with `withIndentation`'s counter and the omission is receipted.
- `packages/trailties/parity/dead-port-mark.json` is deleted.
