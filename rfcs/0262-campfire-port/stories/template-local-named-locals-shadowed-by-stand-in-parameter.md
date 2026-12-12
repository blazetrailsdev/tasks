---
title: "template-local-named-locals-shadowed-by-stand-in-parameter"
status: in-progress
updated: 2026-12-12
rfc: "0262-campfire-port"
cluster: null
packages: ["actionview", "trails-tsc"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11378
claim: "2026-12-12T13:37:56Z"
assignee: "addressable-uri-idna-normalize-origin-and-equality"
blocked-by: null
closed-reason: null
---

## Context

Rails' `render "prompt_item", locals: { group_name: "x" }` (a String first
argument and a hash second) passes the hash as the locals, so the partial gets
one local named `locals`:
`vendor/lexxy/v0.9.24/test/dummy/app/views/groups/index.html.erb:2-5` renders
that way and `groups/_prompt_item.html.erb:1` reads `locals[:group_name]`.

In trails the compiled template stand-in names its own second parameter
`locals` (`packages/trails-tsc/lib/plugins/tse.ts:276-280`: `locals: <type>`,
`void locals`, `const localAssigns = locals`), so inside a `.tse` template the
identifier `locals` is the whole locals object, never the local of that name.
`locals.groupName` is `undefined` and `locals.locals.groupName` is the value.
`packages/lexxy/test/dummy/app/views/groups/_prompt_item.html.tse` reads
`localAssigns.locals.groupName` to get around it.

## Acceptance criteria

- A template rendered with a local named `locals` reads that local through the
  bare identifier `locals`, as Rails does; the stand-in's parameter no longer
  shadows it.
- `packages/lexxy/test/dummy/app/views/groups/_prompt_item.html.tse` reads
  `locals.groupName` and `locals.people`.
- A test in `packages/actionview/test` covers a partial rendered with a local
  named `locals`.
