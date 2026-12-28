---
title: "rack: Files::Iterator hand-writes the each-to-iterator bridge"
status: draft
updated: 2026-12-07
rfc: "0335-rack"
cluster: null
packages: ["rack"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Rack::Files::Iterator` defines `each` only (`vendor/rack/v3.2.8/lib/rack/files.rb:130`).
`packages/rack/lib/files.ts:40-45` adds a hand-written `*[Symbol.iterator]()` beside it that collects
every chunk into an array and yields them, under `@noRailsEquivalent PERMANENT`. No CLAUDE.md section
names that iterator. ruby-compat owns the `each`-to-iterator bridge
(`packages/ruby-compat/lib/enumerator.ts`, `Enumerator`'s `[Symbol.iterator]`).

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- `Parameters#valuesAt` and `Journey::Nodes::Node` are converged.
- `Rack::Headers#valuesAt` (`packages/rack/lib/headers.ts:233`) is `keys.map((key) => this.get(key))`, which is the vendored body `keys.map{|key| self[key]}` (`vendor/rack/v3.2.8/lib/rack/headers.rb:197-199`). `pnpm parity:structural-duplicates:report` still lists it because Rack writes the same body as ruby-compat; nothing is left to change there.

## Acceptance criteria

- [ ] `Rack::Files::Iterator`'s hand-written iterator bridge is removed or converged onto ruby-compat's, and its receipt goes with it.
