---
title: "sanitize: port Sanitize::CSS"
status: in-progress
updated: 2026-12-27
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
pr: trails#11912
claim: "2026-12-27T00:18:30Z"
assignee: "sanitize-css"
blocked-by: null
closed-reason: null
---

## Context

`lib/sanitize/css.rb` (313 code lines) and
`lib/sanitize/transformers/clean_css.rb` (53). `CleanElement` requires `css`,
so this comes first. Tests are in `sanitize-css-tests`.

`css.rb` parses and writes CSS with crass (`Crass.parse`,
`Crass.parse_properties`, `Crass::Parser.parse_rules`,
`Crass::Parser.stringify`). Import them from `@blazetrails/crass`, the shared
port that `crass-own-package` splits out of html-sanitizer.

## Acceptance criteria

- [ ] Both files ported, with a trails smoke test of
      `Sanitize::CSS.properties` and `.stylesheet`.
- [ ] CSS is parsed by `@blazetrails/crass`. No second parser is written, and
      `@blazetrails/sanitize` does not depend on `@blazetrails/html-sanitizer`.
