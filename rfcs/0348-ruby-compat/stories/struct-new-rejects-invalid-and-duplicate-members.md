---
title: "struct-new-rejects-invalid-and-duplicate-members"
status: closed
updated: 2026-12-18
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
closed-reason: "triage 2026-12-18: validation nicety"
---

## Context

MRI's `rb_struct_s_def` (`vendor/ruby/v3.3.11/struct.c:643`) rejects bad member names in its member
loop: `invalid struct member: x=` for an attrset name (`rb_is_attrset_sym`) and `duplicate member: x`
for a repeated one, both `ArgumentError`. trails' `Struct.new` (`packages/ruby-compat/lib/struct.ts`)
accepts both silently. Surfaced in review of trails#11545.

## Acceptance criteria

- [ ] `Struct.new` raises `ArgumentError` "invalid struct member: x=" for a member ending in `=`.
- [ ] `Struct.new` raises `ArgumentError` "duplicate member: x" for a repeated member.
- [ ] Both arms are covered in `packages/ruby-compat/test/struct.trails.test.ts`.
