---
title: "trails-tsc openapi: components keyed on the real Serialized<M, O, B> type"
status: done
updated: 2026-11-30
rfc: "0261-typed-json-openapi"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#10949
claim: "2026-11-30T18:57:23Z"
assignee: "openapi-components-keyed-on-real-serialized"
blocked-by: null
closed-reason: null
---

## Context

trails#10931's options-hash keying (`componentFor` in `packages/trails-tsc/lib/plugins/openapi.ts`: an alias instantiation is keyed by its first program model plus an FNV hash of the other type arguments) is tested only against a fixture `Only<M, K>` alias (`test/plugins/fixtures/openapi/app/models/only.ts`). trails-tsc has no activemodel dependency, so the real `Serialized<M, O, B>` / `SerializedJson<M, O, B>` (`packages/activemodel/lib/serialization.ts:489-493`), as `render({ json: post.asJson({ only: [...] }) })` types it after `render-json-option-carries-body-type`, is never run through the plugin. That type's `B` (the `Base` argument) is also a class, so `args.find(isModel)` may pick the wrong argument.

## Acceptance criteria

- [ ] The fixture app types bodies with the real `SerializedJson` (by a source-relative import, as the fixture does for `Parameters`, since the trails-tsc CI job does not build), with two `only:` option sets and one repeated.
- [ ] Two option sets give two components and a repeated set shares one; the component is named for the model `M`, not `B`.
- [ ] An optional `include:` key is absent from `required`.
