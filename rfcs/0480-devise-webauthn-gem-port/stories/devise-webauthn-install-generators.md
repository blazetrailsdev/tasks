---
title: "Install and JavaScript generators"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: devise-webauthn-app
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-browser-script"
  - "devise-webauthn-model-and-view-generators"
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12138
claim: "2026-12-31T23:30:09Z"
assignee: "devise-webauthn-install-generators"
blocked-by: null
---

## Context

`install_generator.rb`, its initializer template and `javascript_configuration_generator.rb`. The JavaScript one has an
importmap branch, which is out of scope in trails, and a Node branch that puts a script tag in the layout.

RFC sections: § 6.

## Acceptance criteria

- [ ] The 6 install examples and 4 of the 8 JavaScript ones pass, and the 4 for importmap carry a permanent skip.
- [ ] The JavaScript generator adds the import to the Vite entrypoint, once, and reports what to do if there is none.
- [ ] The initializer explains the challenge store as decided in Open question 1.
- [ ] In an app made by `trails new`, the installed app type-checks and its migrations run on all three databases.
