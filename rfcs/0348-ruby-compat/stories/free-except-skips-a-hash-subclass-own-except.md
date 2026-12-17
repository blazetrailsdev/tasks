---
title: "ruby-compat: the free except skips a Hash subclass's own except"
status: draft
updated: 2026-12-17
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found after trails#11532. Ruby sends `hash.except(*keys)` to the receiver. ruby-compat's free `except(hash, ...keys)` (`packages/ruby-compat/lib/hash.ts:1046`) looks for the receiver's own method through `ownMethod`, which answers `undefined` for every `Map`. So a `Hash` subclass that converts its keys never has its own `except` called, and the key is not removed:

- `except(headers, "Content-Type")` on `Rack::Headers` keeps the pair; `headers.except("Content-Type")` removes it.
- `except(hwia, ":a")` on `HashWithIndifferentAccess` and `except(mash, ":a")` on `Hashie::Mash` keep the pair too, and answer a bare `Hash` where Ruby answers the subclass.

Ruby overrides: `vendor/rack/v3.2.8/lib/rack/headers.rb:227-229`, `vendor/rails/v8.1.4.1/activesupport/lib/active_support/hash_with_indifferent_access.rb:325-327`, `vendor/hashie/v5.2.0/lib/hashie/mash.rb:579-582`, `vendor/thor/v1.5.0/lib/thor/core_ext/hash_with_indifferent_access.rb:31-35`. The C body they reach by `super` is `rb_hash_except` (`vendor/ruby/v3.3.11/hash.c:2683`).

trails#11532 fixed the same fault in `fetch` and `slice`: the free function sends to a `Hash` receiver, and `Hash#fetch` / `Hash#slice` hold the raw body. The free `transformValues`, `reject`, `merge`, `mergeBang`, `hashDelete` and `valuesAt` were probed on the same three classes and converted the key correctly.

## Acceptance criteria

- [ ] The free `except` sends to a `Hash` receiver's own `except`; `Hash#except` holds the `rb_hash_except` body and does not call back into the free function.
- [ ] `Rack::Headers#except` (`packages/rack/lib/headers.ts:258`) calls `super.except(...)`, as Ruby does, so it does not recurse.
- [ ] A ruby-compat test with a key-converting subclass that fails on the current code, next to "a Hash subclass that converts its keys" in `packages/ruby-compat/test/hash.trails.test.ts`.
