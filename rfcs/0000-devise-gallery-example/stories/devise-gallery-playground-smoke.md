---
title: "Playground: smoke-test every page of the Devise gallery"
status: draft
updated: 2026-12-24
rfc: "0000-devise-gallery-example"
cluster: gallery-playground
packages: ["website"]
deps:
  [
    "devise-gallery-in-the-playground",
    "devise-gallery-locales",
    "devise-gallery-provider-setup-pages",
  ]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Verification. The integration tests in the example run on Node. This checks the same
pages in a tab, where the session, URLs and mail take a different path. Steps go in
`packages/website/playground/scripts/smoke.mjs`.

## Acceptance criteria

- [ ] One step per plugin: developer sign-in, a magic link, an accepted invitation, an
      expired password, an ended session, a security question, a verification code and a
      language change.
- [ ] Each step that sends mail follows the link in the opened message.
- [ ] No step leaves an error in the console.
- [ ] The steps add no more than about a minute per browser. If they add more, they run as
      their own CI job.
- [ ] Bugs found are fixed or filed in the RFC of the package they belong to.
