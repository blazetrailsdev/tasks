---
title: "trails-tsc openapi: schemas for body types typeToString cannot name (non-exported interfaces)"
status: done
updated: 2026-11-30
rfc: "0261-typed-json-openapi"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#10949
claim: "2026-11-30T18:57:23Z"
assignee: "openapi-components-keyed-on-real-serialized"
blocked-by: null
closed-reason: null
---

## Context

trails#10915 landed `packages/trails-tsc/lib/plugins/openapi.ts`. `openapiDocument` prints each `render({ json })` body type with `checker.typeToString(type, undefined, NoTruncation | UseFullyQualifiedType)`, rewrites `import("…")` paths with the `IMPORT_TYPE` regex, and writes the result into a virtual alias file. `generateSchemas` then hands that file to `ts-json-schema-generator`. A type that this text can't name has no schema. Today it only gets a warning (`json body type cannot be named (Feed)`; fixture `test/plugins/fixtures/openapi/app/controllers/posts-controller.ts#feed`). The types that hit this are:

- a non-exported interface or type alias,
- an anonymous class instance,
- a generic `T` in scope,
- a type printed as `typeof x`.

The round trip through source text is also fragile: it depends on the shape of TS's `import("…", { with: … })` output.

## Acceptance criteria

- [ ] The `feed` action (a non-exported `Feed` interface) gets a real response schema, not a warning. Do this by feeding the generator a node it can resolve: the declaration's own node, or a `typeof`-free alias placed beside the controller in a virtualized copy.
- [ ] `IMPORT_TYPE` and the regex rewrite of `typeToString` output are removed.
- [ ] The existing snapshot in `packages/trails-tsc/test/plugins/__snapshots__/openapi.test.ts.snap` is otherwise unchanged.
