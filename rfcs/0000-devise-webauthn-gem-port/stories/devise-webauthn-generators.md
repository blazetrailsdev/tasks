---
title: "Install, migration, views, controllers and JavaScript generators"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: devise-webauthn-app
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-views-helpers-and-javascript"
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

Six generators under `devise:webauthn`. The JavaScript one has an importmap branch, which is out of scope in trails,
and a Node branch that puts a script tag in the layout.

## Acceptance criteria

- [ ] 24 of the 28 examples pass, and the 4 for importmap carry a permanent skip.
- [ ] The JavaScript generator adds the import to the Vite entrypoint, once, and reports what to do if there is none.
- [ ] The initializer explains the challenge store as decided in Open question 2.
- [ ] In an app made by `trails new`, the migrations run on all three databases and the app type-checks.
