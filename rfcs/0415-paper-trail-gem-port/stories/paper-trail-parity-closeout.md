---
title: "paper-trail: parity close-out and README"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-close
packages: ["paper-trail"]
deps:
  [
    "paper-trail-overlapping-requests-acceptance",
    "paper-trail-cleaner-and-version-limit",
    "paper-trail-json-column-specs",
    "paper-trail-widget-specs-reify-and-navigation",
    "paper-trail-article-book-and-document-specs",
    "paper-trail-person-and-translation-specs",
    "paper-trail-sti-and-item-subtype-specs",
    "paper-trail-on-option-and-event-specs",
    "paper-trail-small-model-specs",
    "paper-trail-request-and-entry-specs",
    "paper-trail-config-and-serializer-specs",
    "paper-trail-reads-rows-written-by-ruby",
  ]
deps-rfc: []
est-loc: 240
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:25Z"
assignee: "paper-trail-parity-closeout"
blocked-by: null
---

## Context

Final story. It depends on every story that ends a chain.

## Acceptance criteria

- [ ] `parity:api` and `parity:test` are at 100% for `paper-trail`, with only the permanent rows the RFC names, no baseline rows, and no row naming this RFC.
- [ ] `packages/paper-trail/README.md` covers install, choosing json columns, `await`, `whodunnit` in controllers and jobs, `request(...)` blocks, the test helpers, and moving from Rails.
- [ ] It says that an app using `RequestStore` moves to `CurrentAttributes`, and what to do without the trailtie or outside Node.
- [ ] A generated trails app with a signed-in user has been run in a browser: an edit shows up in `versions` with that user, and the version reverts.
