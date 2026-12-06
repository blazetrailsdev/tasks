---
title: "READMEs from scratch: the compiler, build and test tooling packages"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: packaging
packages:
  ["trails-tsc", "tsc-core", "tse-compiler", "vite-assets", "vite-trails", "vitest-matchers"]
deps: [launch-readme-template-and-root]
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § 4 item 1. Batch four of four. Packages: trails-tsc, tsc-core, tse-compiler, vite-assets, vite-trails, vitest-matchers. These have no Rails counterpart for most of their surface, so the template's "what it ports" line names the closest one (`vite_ruby`, `vite_rails`, ERB) or says none.

## Acceptance criteria

- [ ] Each package has a README written from scratch; `trails-tsc` covers its plugins (typed models from `db/schema.ts`, the OpenAPI document).
- [ ] Each example runs in CI.
- [ ] The readiness gate reports the README column green for all six.
