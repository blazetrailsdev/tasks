---
title: "flipper: parity close-out, README and the example app"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-close
packages: ["flipper"]
deps:
  [
    "sanitize-css-tests",
    "sanitize-entry-and-transformer-tests",
    "sanitize-clean-element-tests",
    "sanitize-malicious-html-tests",
    "sanitize-malicious-css-tests",
    "flipper-percentage-of-actors-specs",
    "flipper-expression-specs",
    "flipper-gate-and-group-specs",
    "flipper-feature-specs-operations-and-instrumentation",
    "flipper-feature-specs-state-and-values",
    "flipper-feature-specs-expressions-and-gates",
    "flipper-integration-specs",
    "flipper-memoizable-specs",
    "flipper-instrumented-adapter-specs",
    "flipper-synchronizer-specs",
    "flipper-named-instances-specs",
    "flipper-active-record-adapter-specs",
    "flipper-dalli-adapter",
    "flipper-redis-adapters",
    "flipper-pstore-adapter",
    "flipper-http-adapter-specs",
    "flipper-poller-specs",
    "flipper-setup-generator",
    "flipper-api-features-specs",
    "flipper-api-gates-specs",
    "flipper-api-request-specs",
    "flipper-api-mutation-input-specs",
    "flipper-ui-core-specs",
    "flipper-ui-features-specs",
    "flipper-ui-feature-page-specs",
    "flipper-ui-actor-and-group-specs",
    "flipper-cloud-telemetry-specs",
    "flipper-cloud-configuration-specs",
    "flipper-cloud-middleware-specs",
    "flipper-cloud-memory-reads-specs",
    "flipper-cloud-engine-specs",
    "flipper-cloud-migrate",
  ]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Final story. It depends on every story that ends a chain.

## Acceptance criteria

- [ ] `parity:api` and `parity:test` are at 100% for `flipper`, with only the
      permanent rows the RFC lists.
- [ ] `packages/flipper/README.md` covers install, choosing an adapter by
      import, `await`, actors, the UI and API mounts, and Cloud, with absolute
      links.
- [ ] A trails app with the Active Record adapter, UI and API mounted has been
      run in a browser, and flags set by the Ruby gem in the same database
      read the same.
