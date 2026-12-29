---
title: "HashWithIndifferentAccess and stringify_keys keep a leading colon in a String key"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: values
packages: ["activesupport", "actionpack", "actionview"]
deps: ["ruby-compat-core-answers-a-js-symbol"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12000
claim: "2026-12-28T16:06:18Z"
assignee: "hash-key-conversion-keeps-a-leading-colon"
blocked-by: null
closed-reason: null
---

## Context

`convertKey` (`packages/activesupport/lib/hash-with-indifferent-access.ts:622`) removes the colon from any key,
so a request parameter named `:admin` is read as `admin`. Rails converts only a Symbol
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/hash_with_indifferent_access.rb:411-413`).
`stringifyKeys` and its variants (`packages/activesupport/lib/hash-utils.ts:126,135,140,191`) turn
`{ ":)": 1 }` into `{ ")": 1 }`, where Rails leaves a String alone
(`core_ext/hash/keys.rb:11,17,85,92`).

`symbolizeKeys` produces `":name"` keys for `inspect` (RFC 0149). That output is code-only and stays, so
any caller that passes it to `stringifyKeys` or to a HWIA has to change.

## Acceptance criteria

- [ ] `new HashWithIndifferentAccess({ ":admin": 1 }).get("admin")` is nil, and `Parameters` answers the same.
- [ ] The four `stringify` functions change a JS symbol key only.
- [ ] Every `lib` caller that hands colon-spelled keys to these functions is found and changed: `stringifyKeys` has about 50, mostly in ActionView's form helpers.
- [ ] `symbolizeKeys` and `rbInspect` output is unchanged, pinned by the existing message tests.
- [ ] A trails test covers the request path: `?:admin=1` does not set `admin`.
