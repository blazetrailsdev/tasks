---
title: "omniauth: parity close-out, READMEs and unblocking devise-omniauth"
status: in-progress
updated: 2026-12-20
rfc: "0376-omniauth-gem-port"
cluster: oa-app
packages: ["omniauth", "hashie"]
deps:
  [
    "hashie-hash-array-utils",
    "hashie-mash",
    "hashie-mash-spec-access-and-conversion",
    "hashie-mash-spec-derived-and-serialized",
    "hashie-mash-spec-warnings-and-updating",
    "hashie-package-setup",
    "omniauth-auth-hash",
    "omniauth-builder-and-developer",
    "omniauth-configuration",
    "omniauth-in-a-trails-app",
    "omniauth-package-setup",
    "omniauth-rails-csrf-protection-port",
    "omniauth-rails-csrf-token-verifier",
    "omniauth-spec-configuration",
    "omniauth-spec-form-failure-and-token",
    "omniauth-spec-hosts-paths-sign-ins",
    "omniauth-strategy",
    "omniauth-strategy-modules",
    "omniauth-strategy-spec-options",
    "omniauth-strategy-spec-paths-and-hooks",
    "omniauth-strategy-spec-phases-and-mocks",
    "omniauth-strategy-spec-redirect",
    "omniauth-strategy-spec-token-and-setup",
    "omniauth-test-support",
    "rack-protection-awaits-async-session",
    "vendor-omniauth-rails-csrf-protection-source",
  ]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11632
claim: "2026-12-20T18:47:33Z"
assignee: "omniauth-parity-closeout"
blocked-by: null
closed-reason: null
---

## Context

RFC Verification. Final story.

## Acceptance criteria

- [ ] `parity:api` 100% for omniauth and for hashie outside its unported-files
      rows; `parity:api:extra` reports no untagged extra in either.
- [ ] `parity:test`: all 579 omniauth and 206 closure examples matched or
      skipped under a cited `PERMANENT-SKIP:`.
- [ ] Package READMEs written; `devise-omniauth` (`0273-devise-gem-port`) is
      unblocked with `tasks` verbs once this lands.
