---
title: "Create @blazetrails/flipper, registered and parity-enrolled"
status: in-progress
updated: 2026-12-25
rfc: "0407-flipper-gem-port"
cluster: flipper-setup
packages: ["flipper"]
deps: ["vendor-flipper-source"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11855
claim: "2026-12-25T16:14:29Z"
assignee: "flipper-package-setup"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 1 and 2. Precedent for the optional framework peers and the `./*`
subpath export: `packages/pagy/package.json`. Packages that only one part
needs (activerecord, activesupport, redis, dalli, rack-protection, sanitize,
trailties) are optional peers, so the root entry must not import them.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/version.rb` (13 lines)
- `lib/flipper/metadata.rb` (12 lines)
- `lib/flipper/errors.rb` (40 lines)
- `lib/flipper/instrumenters/memory.rb` (42 lines)
- `lib/flipper/instrumenters/noop.rb` (9 lines)
- `spec/flipper/instrumenters/memory_spec.rb` (43 lines, 3 examples)
- `spec/flipper/instrumenters/noop_spec.rb` (27 lines, 3 examples)
- `spec/support/fail_on_output.rb` (8 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `packages/flipper` exists and is published; it requires only
      ruby-compat, date and rack, and the rest are optional peers.
- [ ] `compareApi` / `compareTests` turned on;
      `pnpm parity:api --package flipper` reports the package and
      `pnpm guards` is green.
- [ ] The files RFC § Non-goals lists are `PERMANENT` `unportedFiles` rows,
      and their specs are excluded the same way, with the ruling in
      `packages/flipper/CLAUDE.md`.
- [ ] Importing `@blazetrails/flipper` with none of the optional peers
      installed works (a test proves it).
