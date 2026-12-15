---
title: "rb-f-require-file-waits-on-load-lock"
status: draft
updated: 2026-12-15
rfc: "0348-ruby-compat"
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

MRI's `load_lock` (`vendor/ruby/v3.3.11/load.c:927-951`) guards file `require` in `require_internal` (`load.c:1236`). `rbFRequire` (`packages/ruby-compat/lib/load.ts`) now waits for a load already in flight (trails#11449). `rbFRequireFile` still has no such lock, so two concurrent calls can both evaluate the same file. It adds a file to `loadingTable` but nothing waits on it. Found in review of trails#11449.

## Acceptance criteria

- A concurrent `rbFRequireFile` of a path being loaded waits for that load. It answers `false` on success and loads the file itself on failure, as `rbFRequire` does.
- A test where two concurrent requires evaluate the file once.
