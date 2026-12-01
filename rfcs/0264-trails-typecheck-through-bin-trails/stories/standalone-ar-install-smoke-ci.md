---
title: "CI packs activerecord and activerecord-cli and runs trails-tsc with no views packages installed"
status: draft
updated: 2026-11-30
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: boundary
packages: [activerecord-cli]
deps: [activerecord-cli-drops-trails-tsc-runtime-dep]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC § Design: the third boundary guard. The package.json edge and the lint
rule can both be defeated by a transitive dependency. Only a real install
proves the requirement.

## Acceptance criteria

- [ ] A CI job packs activerecord, activerecord-cli and their runtime closure,
      and installs them into an empty directory.
- [ ] The job fails if actionpack, actionview, zeitwerk or trails-tsc
      resolve. tse-compiler is not on the list: it is trails' ERB, and
      `ActiveSupport::ConfigurationFile#render`
      (`vendor/rails/v8.0.5.2/activesupport/lib/active_support/configuration_file.rb:55-56`)
      renders `database.yml` and fixture YAML through stdlib `erb`, which every
      Rails install carries. activesupport depends on it for that reason.
- [ ] `trails-tsc --schema db/schema.ts` on a two-model fixture exits 0, and
      it reports a planted type error with the right file and line.
