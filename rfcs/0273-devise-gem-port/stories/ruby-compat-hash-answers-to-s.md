---
title: "ruby-compat-hash-answers-to-s"
status: in-progress
updated: 2026-12-12
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11377
claim: "2026-12-12T13:36:46Z"
assignee: "devise-integration-lockable-and-rememberable-tests"
blocked-by: null
closed-reason: null
---

## Context

MRI aliases `Hash#to_s` to `Hash#inspect` (`rb_hash_inspect`,
`vendor/ruby/v3.3.11/hash.c:3483`, alias at `:7197`), so `{}.respond_to?(:to_s)` is true and
`send(:to_s)` answers `{:error=>"..."}`. ruby-compat's `Hash` (`packages/ruby-compat/lib/hash.ts`)
has neither member, so `rbObjRespondTo(new Hash(), "toS")` is false. Devise's
`FailureApp#http_auth_body` (`vendor/devise/.../lib/devise/failure_app.rb:212-213`, ported in
`packages/devise/lib/failure-app.ts`) therefore answers the bare message for a `:s` request
format. A `toS` member added in trails#11341 raised ruby-compat's extra-surface `total` mark
(77 → 78), because `hash.ts` maps to no Rails file, so it was taken back out.

## Acceptance criteria

- `rbObjRespondTo(new Hash(), "toS")` is true, and `rbFSend(hash, "toS")` answers `rbInspect(hash)`.
- ruby-compat's extra-surface mark does not grow (the member is credited, or it is seated where `Object#to_s` already dispatches).
- devise's failure-app trails test covers the `:s` format.
