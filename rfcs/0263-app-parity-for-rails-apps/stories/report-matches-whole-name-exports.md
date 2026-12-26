---
title: "Match owners the scaffold exports by their whole name"
status: draft
updated: 2026-12-26
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

When two owners in one Ruby file share a short name (`Box::A::Error` and
`Box::B::Error`), `exportNames` in `packages/app-parity/lib/scaffold.ts` exports the
first as `Error` and the second by its whole name, `BoxBError`, because one TS file
cannot export `Error` twice. `isPorted` in `lib/app-compare.ts` only compares the last
segment of the Ruby owner, so the report lists `Box::B::Error#reason` as missing from
the file the scaffold just wrote. `pairOwners` in `lib/models.ts` also pairs macros by
the last segment, so the macros of such a class need the same check.

## Acceptance criteria

- The api and models surfaces match the members and macros of an owner exported by its
  whole name.
- A method of `Box::B::Error` is not matched by one of the class exported as `Error`
  when `BoxBError` exists.
- A test scaffolds a file with two owners of one short name and gets 100% on both
  surfaces.
