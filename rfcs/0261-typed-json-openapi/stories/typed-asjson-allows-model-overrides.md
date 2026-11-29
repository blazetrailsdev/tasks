---
title: "typed-asjson-allows-model-overrides"
status: in-progress
updated: 2026-11-29
rfc: "0261-typed-json-openapi"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10899
claim: "2026-11-29T13:58:42Z"
assignee: "asjson-absent-root-honors-include-root-in-json"
blocked-by: null
closed-reason: null
---

## Context

trails#10883 typed `Base#serializableHash` (`SerializedRecord` in `packages/activerecord/lib/serialization.ts`). It also tried typing `asJson` as RFC 0261 § Design 2 gives it, `asJson<const O extends TypedSerializeOptions<this, Base>>(options?: O): SerializedJson<this, O, Base>`. That makes every model override of `asJson` a compile error (TS2430: an override's concrete return type is never assignable to Base's generic return). Overriding `as_json` is a normal Rails pattern, and `examples/twelve-dollar-server/app/models/post.ts:46` does it. The operator ruled to ship typed `serializableHash` only and leave `asJson` returning `Record<string, unknown>` until overrides have a design.

## Acceptance criteria

- [ ] `post.asJson({ only: ["id"] })` is typed `{ id: number }`, while a subclass override such as `asJson() { return { id: this.id } }` still compiles (`examples/twelve-dollar-server` typechecks).
- [ ] The design for overrides is recorded in RFC 0261 § Design 2, or the RFC is amended.
- [ ] The absent-`root` / `includeRootInJson` typing is handled with it, or stays tracked by `asjson-absent-root-honors-include-root-in-json`.
