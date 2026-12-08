---
title: "call-args credits a native spelling only on a TS Array or plain-object receiver"
status: in-progress
updated: 2026-12-08
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11250
claim: "2026-12-08T00:58:21Z"
assignee: "call-args-native-spelling-ts-receiver-type"
blocked-by: null
closed-reason: null
---

## Context

trails#11241 made `isEquivalentSpelling` (`packages/parity/lib/api-compare/naming-taxonomy.ts`, `NATIVE_RECEIVER_KINDS`) receiver-aware through the Ruby extractor's `call:<name>~<kind>` descriptor (`extract-ruby-api.rb#describe_arg`). It is a denylist: `local` / `ivar` / `expr` receivers are credited because Ripper records only a shape for them. So a ruby-compat `Hash` (or `Map`) held in a local or ivar and ported as `Object.assign` / `.slice()` / `.flat()` / `.filter()` still reads as faithful. CLAUDE.md § "Hash calls on a plain object" and § "Array, String and Enumerable calls on a native value" keep the helper there. Ruby examples: `opts.merge!(event: :authentication)` (`vendor/warden/.../lib/warden/proxy.rb`, `_perform_authentication`) is faithful only because `opts` ports as a plain object.

## Acceptance criteria

- The TS extractor records the checked type of a `merge!`/`dup`/`flatten`/`find_all` native-spelling site's receiver (`Object.assign`'s first argument, the `.slice()`/`.flat()`/`.filter()` receiver): plain object / Array vs `Hash` / `Map` / other.
- `isEquivalentSpelling` credits the native spelling only where that TS receiver is an Array or plain object, turning the Ruby-side denylist into the allowlist the story `call-args-no-js-equivalent-receiver-aware` asked for.
- Every surfaced row converges to the ruby-compat helper; none is baselined. A unit test covers `Object.assign(hashInstance, …)` (not equal) vs `Object.assign({}, …)` (equal).
