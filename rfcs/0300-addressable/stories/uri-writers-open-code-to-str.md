---
title: "uri-writers-open-code-to-str"
status: draft
updated: 2026-12-27
rfc: "0300-addressable"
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

Uncovered by `compare-a-set-accessor-with-its-ruby-writer`, which pairs a Ruby `x=` with its `set x` accessor and the two halves of a get/set pair apart. Before it these bodies were in no arms row. List them with `pnpm parity:api:arms:report`. Line numbers are from that PR.

All in `packages/addressable/lib/uri.ts` against `vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb`:

- `scheme=` (`:542` against `:1012`), `userinfo=` (`:691` against `:1194`), `authority=` (`:818` against `:1400`), `port=` (`:877` against `:1545`) and `path=` (`:978` against `:1715`). Each writes Ruby's `x.to_str` as `typeof x === "string" ? x : x.toStr()`, in place, up to twice in one body.
- `userinfo` (`:660` against `:1154`) and `authority` (`:786` against `:1360`): the `&& @x ||= begin … end` memo is an early return and an `if`.
- `site` (`:912` against `:1616`). Ruby is `(scheme || authority) && @site ||= begin … end`; the port is an early return and an `if`.

## Acceptance criteria

- `pnpm parity:api:arms:report` lists none of the pairs above, or the arm left over carries an `@inventedArm` receipt whose language limit is stated in the PR.
- The `to_str` conversion is one ruby-compat call, not an open-coded ternary.
