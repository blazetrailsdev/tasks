---
title: "cbor: port the gem's own skip and skip_nil fixes once a release holds them"
status: blocked
updated: 2027-01-01
rfc: "0480-devise-webauthn-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: "2027-01-01T23:02:39Z"
assignee: "cbor-port-upstream-skip-fixes-when-released"
blocked-by: "Waits for a release of the cbor gem later than 0.6.2.2 that holds cabo/cbor-ruby#40 and/or #41. Checked 2027-01-01: both PRs are open and 0.6.2.2 is the newest version on rubygems.org."
closed-reason: null
---

## Context

`Unpacker#unpackerSkip` (`packages/cbor/lib/unpacker.ts:714`) deviates from the vendored gem by an operator
ruling of 2026-12-30 (trails#12099, `packages/cbor/CLAUDE.md`). The gem's `msgpack_unpacker_skip`
(`vendor/cbor/ccb09ff16ff1b3d294c2b30a28b486db911a7821/ext/cbor/unpacker.c:704-745`) never clears the head byte
of a break, so `9f 01 ff` hangs and `82 ff` is accepted.

Two upstream PRs, both open on 2026-12-31, change this code:

- [cabo/cbor-ruby#40](https://github.com/cabo/cbor-ruby/pull/40) stops `skip` looping on indefinite containers.
- [cabo/cbor-ruby#41](https://github.com/cabo/cbor-ruby/pull/41) adds `reset_head_byte(uk)` to the `IB_NIL` arm of
  `msgpack_unpacker_skip_nil` (`unpacker.c:776`), so `skip_nil` consumes the nil. The port copies the gem's
  current behaviour in `skipNil` (`packages/cbor/lib/unpacker.ts:206`).

This waits on a gem release later than 0.6.2.2 that holds them. Until then there is nothing to converge to.

## Acceptance criteria

- [ ] `vendor/cbor` is bumped to the release, and `Unpacker#unpackerSkip` has the branches of its `msgpack_unpacker_skip`.
- [ ] `skip` still accepts `7f 7f 61 61 ff ff`, which `read` accepts and PR 40 rejects, unless the release accepts it too.
- [ ] If the release holds PR 41, `skipNil` consumes the nil, with a test that fails on the present code.
- [ ] The `skip` section of `packages/cbor/CLAUDE.md` and the README bullet are deleted, or cut to what still differs.
