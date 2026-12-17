---
title: "Create @blazetrails/hashie: enrollment, unported-files rows, version.rb and logger.rb"
status: in-progress
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-hashie
packages: ["hashie"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11522
claim: "2026-12-17T03:33:38Z"
assignee: "hashie-package-setup"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3. Root package story for hashie 5.2.0 (vendored by trails#11370
with `compareApi` / `compareTests` off). Precedent: `packages/warden`. RFC Open questions 1 and 2
(resolved): `Mash.load` and `with_accessors!` are left out, and the
out-of-closure files are permanent rows.

## Acceptance criteria

- [ ] `packages/hashie` exists, published, depending only on
      `@blazetrails/ruby-compat`; `compareApi` / `compareTests` turned on.
- [ ] `vendor/hashie/v5.2.0/lib/hashie/version.rb` and `logger.rb` (35) ported, with
      `version_spec.rb` and `hashie_spec.rb` (2 examples) passing.
- [ ] Every `lib/hashie` file outside the nine-file `Mash` closure (RFC § Design 2)
      is a `PERMANENT` `unportedFiles` row in `packages/hashie/parity.config.ts`,
      with the ruling recorded in `packages/hashie/CLAUDE.md`.
- [ ] `load` and `with_accessors!` are `SCOPED_SKIP_GROUPS` entries for
      `mash.rb`.
