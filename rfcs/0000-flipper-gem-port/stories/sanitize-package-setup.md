---
title: "Vendor sanitize v7.0.4 and create @blazetrails/sanitize with its configs"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-sanitize
packages: ["sanitize"]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 9. `lib/sanitize/version.rb`, `config.rb` (38 code lines) and
`config/{default,basic,restricted,relaxed}.rb`; `relaxed.rb` is 820 lines of
data, mostly CSS property names. Runtime dependencies: crass
(`packages/html-sanitizer`) and `@blazetrails/nokogiri`.

## Acceptance criteria

- [ ] `vendor/sources.ts` gains `sanitize` at `ref: "v7.0.4"` (SHA
      `7ad92b24bef767f68be5b1b064a78064b8533318`).
- [ ] `packages/sanitize` exists, published and parity-enrolled, with the MIT
      notice.
- [ ] The five config files ported, `relaxed.rb`'s lists generated from the
      vendored source rather than typed; `test/test_config.rb` ported and
      passing.
