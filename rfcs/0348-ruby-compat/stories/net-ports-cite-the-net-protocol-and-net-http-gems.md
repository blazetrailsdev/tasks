---
title: "Net::Protocol and Net::HTTP cite the vendored gems Rails resolves, not Ruby's bundled copies"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: citation hygiene"
---

## Context

`vendor/net-protocol/v0.2.2` is vendored (`vendor/sources.ts:1234-1243`, the
version `vendor/rails/v8.0.5.2/Gemfile.lock:389` resolves, pulled in for
net-smtp) but nothing cites it. `packages/ruby-compat/lib/net/protocol.ts`
cites Ruby's bundled copy, `vendor/ruby/v3.3.11/lib/net/protocol.rb` (18
citations). The two files are identical today (both `VERSION = "0.2.2"`), so
the switch changes no behaviour, but only the gem copy moves when Rails' lock
moves.

Net::HTTP has the same split and a real drift: `lib/net/http.ts` cites
`vendor/ruby/v3.3.11/lib/net/http.rb` (44 citations, `VERSION = "0.4.1"`),
while `vendor/rails/v8.0.5.2/Gemfile.lock:380` resolves `net-http (0.6.0)`,
which is not vendored.

## Acceptance criteria

- [ ] `lib/net/protocol.ts` cites `vendor/net-protocol/v0.2.2/lib/net/protocol.rb`,
      and the `net-protocol` source lists `ruby-compat` in its `packages`
      (`vendor/sources.ts`), so `parity:api` compares against it
- [ ] `net-http` v0.6.0 is vendored as its own source, `lib/net/http.ts` and
      `lib/net/http/*` cite it, and the port is converged to 0.6.0 through the
      bump-ledger procedure (`vendor/README.md`, "Upgrading a source"); any
      0.4.1 → 0.6.0 body change too big for this story is filed as its own
- [ ] `pnpm vendor:recite` and `scripts/vendor-citations.test.ts` pass

## Verification

`grep -c "vendor/ruby/v3.3.11/lib/net/" packages/ruby-compat/lib/net -r` is 0,
and `pnpm parity:changed` is non-negative for ruby-compat.
