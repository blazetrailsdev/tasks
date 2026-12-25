---
title: "string-b-raises-no-method-error-on-nil"
status: draft
updated: 2026-12-25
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
closed-reason: null
---

## Context

ruby-compat's `b` (`packages/ruby-compat/lib/string/b.ts:22-27`) raises `NoMethodError` for an Array receiver but runs every other non-byte value through `String(str)`, so `b(null)` returns the bytes of `"null"`. Ruby raises ``NoMethodError: undefined method `b' for nil``.

Found on trails#11861. `Redis::KeyspaceNotifications::Channels.build` calls `suffix.b` (`vendor/redis/v6.1.1/lib/redis/keyspace_notifications/channels.rb`), so a `nil` key raises in Ruby. In trails `Channels.keyspace(null, { db: 3 })` returns `"__keyspace@3__:null"`, and `manager.subscribeKeyspace(null)` subscribes to the key named `null`.

## Acceptance criteria

- [ ] `b(null)` and `b(undefined)` raise `NoMethodError` with the message the package's other nil receivers use.
- [ ] Callers of `b` that relied on the coercion are converged against their Ruby source.
- [ ] A test covers `b(null)`, and one covers `Channels.keyspace(null)`; both fail without the change.
