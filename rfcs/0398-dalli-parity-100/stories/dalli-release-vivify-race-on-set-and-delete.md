---
title: "Release the vivify race when a key is set or deleted"
status: in-progress
updated: 2026-12-26
rfc: "0398-dalli-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11873
claim: "2026-12-26T01:44:42Z"
assignee: "dalli-release-vivify-race-on-set-and-delete"
blocked-by: null
closed-reason: null
---

## Context

Upstream, `vivify_ttl` puts a stub under the caller's own key (the meta `N` flag, `vendor/dalli/v5.5.0/lib/dalli/protocol/request_formatter.rb:49`). `Client#delete` (`vendor/dalli/v5.5.0/lib/dalli/client.rb:649`), `#delete_multi` (`:679`) and `#set` (`:526`) act on that key, so each one ends the recache race.

trails#11754 emulates the flag over the binary protocol with a separate lock key: `Base#lockKey` and `Base#metaGet`, `packages/dalli/lib/protocol/base.ts:537` and `:549`. Only `fetchWithLockRequest` deletes it, `packages/dalli/lib/client.ts:967`. So:

- After `fetchWithLock`'s block raises, `delete(key)` does not let the next caller win. Callers read `nil` until the lock TTL passes; with a TTL of 0 the lock stays until `flush`.
- A `getWithMetadata(key, { vivifyTtl })` caller that wins and then calls `set` leaves the lock key for the rest of its TTL. If the value is deleted or evicted inside that window, nobody wins the race.

`docs/porting/out-of-scope.md` § "dalli's wire layer is memjs" documents both. #11754 left them because releasing the lock on every `delete` or `set` costs a second request. The operator has not ruled on this difference; only the namespace one was ruled permanent.

Converged shape: the race ends wherever upstream removes or replaces the stub. One option to measure first is to store the stub under the caller's key with a reserved bitflag, as upstream's own stub is an item under that key, and replace it on `set`. That removes the lock key and the extra request, but every read path must then treat the stub as upstream's readers do.

## Acceptance criteria

- [ ] After a `fetchWithLock` block raises, `delete` and `deleteMulti` of the key let the next `fetchWithLock` caller win at once.
- [ ] A `getWithMetadata` winner that stores a value with `set` ends the race.
- [ ] A plain `get`, `set` or `delete` on a key that was never vivified sends no additional request.
- [ ] The matching bullets in `docs/porting/out-of-scope.md` and "keeps the lock key until lock_ttl when the block raises" (`packages/dalli/test/integration/fetch-with-lock.trails.test.ts:32`), which pins `delete` not releasing the race, are updated.
