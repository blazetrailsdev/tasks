---
title: "sanitize: port Sanitize::CSS"
status: ready
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-sanitize
packages: ["sanitize"]
deps:
  - sanitize-package-setup
  - crass-security-bump
  - crass-own-package
deps-rfc: []
est-loc: 390
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`lib/sanitize/css.rb` (313 code lines) and
`lib/sanitize/transformers/clean_css.rb` (53). `CleanElement` requires `css`,
so this comes first. Tests are in `sanitize-css-tests`.

## Acceptance criteria

- [ ] Both files ported, with a trails smoke test of
      `Sanitize::CSS.properties` and `.stylesheet`.
