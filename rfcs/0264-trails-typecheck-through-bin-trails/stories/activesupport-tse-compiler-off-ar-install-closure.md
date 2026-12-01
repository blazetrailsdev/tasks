---
title: "activesupport-tse-compiler-off-ar-install-closure"
status: closed
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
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
closed-reason: "FALSIFIED: tse-compiler is trails' ERB; Rails' ConfigurationFile#render (activesupport/lib/active_support/configuration_file.rb:55-56) renders config and fixture YAML through stdlib erb, which every Rails install carries, so activerecord's closure legitimately includes it."
---

## Context

RFC 0264's standalone install guard (`scripts/standalone-ar-install-smoke/run.sh`
in trails) packs activerecord-cli's runtime closure and fails if a views
package resolves. `@blazetrails/tse-compiler` could not be on its forbidden
list: `packages/activesupport/lib/configuration-file.ts:8` statically imports
`parse` from it, and `@blazetrails/activesupport` lists it in `dependencies`,
so every activerecord install carries the template compiler.

Rails' `ActiveSupport::ConfigurationFile#read`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/configuration_file.rb`)
renders the file through ERB only when it is parsed, and `require "erb"` is
stdlib, so Rails pays no gem edge for it.

## Acceptance criteria

- [ ] activesupport reaches tse-compiler only where a configuration file is
      actually rendered (an awaited load step, per CLAUDE.md § "An adapter file
      is loaded by an awaited step"), or tse-compiler becomes an optional peer.
- [ ] `tse-compiler` is added to the forbidden list in
      `scripts/standalone-ar-install-smoke/run.sh`, and the job stays green.
