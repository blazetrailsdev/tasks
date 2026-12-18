---
title: "ruby-compat-random-new-bytes"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new class, worked around"
---

## Context

`WebPush::Encryption.encrypt` draws its 16-byte salt with `Random.new.bytes(16)`
(`vendor/web-push/v3.1.0/lib/web_push/encryption.rb:12`). ruby-compat has no
`Random` class, so `packages/web-push/lib/encryption.ts` writes
`SecureRandom.bytes(16)` and carries one call-args baseline row for it:
`scripts/api-compare/call-mismatches-exclude/web-push/encryption.json`
(`order:bytes,constructor`).

MRI's `Random.new` seeds a Mersenne Twister from the OS random source
(`random_init` / `rand_init`, `vendor/ruby/v3.3.11/random.c`), and
`Random#bytes` (`random_bytes` → `rb_random_bytes`, same file) reads the
generator. It is the only `Random.new` call in a vendored gem trails ports
today.

## Acceptance criteria

- [ ] ruby-compat exports `Random` with `new Random(seed?)`, `#bytes(n)` and `#seed`, each citing its `random.c` line, with a seeded test whose expected bytes come from running Ruby 3.3
- [ ] `packages/web-push/lib/encryption.ts` reads `new Random().bytes(16)`
- [ ] the `web-push/encryption.json` baseline row is deleted and `pnpm parity:api:calls:args` is green
