---
title: "addressable-uri-setters-call-to-str"
status: ready
updated: 2026-12-09
rfc: "0262-campfire-port"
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

`Addressable::URI`'s setters convert their argument with `to_str` after checking `respond_to?(:to_str)`: `scheme=` (`vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb:1014-1016`), `user=`, `password=`, `userinfo=`, `host=`, `authority=`, `path=`, `query=` and `fragment=` follow the same shape.

In `packages/addressable/lib/uri.ts` those setters check `rbObjRespondTo(value, "toStr")` and then call `String(value)`. `String()` calls `toString`, not `toStr`, so an object that answers only `toStr` (the spec's `SuperString`, `packages/addressable/test/uri-spec.test.ts:18-28`) becomes `"[object Object]"`. trails#11290's `site=` and `request_uri=` call `toStr()`; `URI.parse` already did (`uri.ts:177`).

## Acceptance criteria

- Every `Addressable::URI` setter that Ruby converts with `to_str` calls `toStr()` on a non-string argument, in the one idiom the file already uses.
- A setter given an object with only `toStr` stores that object's string.
