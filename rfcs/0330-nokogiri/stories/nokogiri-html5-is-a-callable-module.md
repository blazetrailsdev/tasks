---
title: "nokogiri: make Nokogiri.HTML5(...) callable, as XML and HTML4 are"
status: draft
updated: 2026-12-25
rfc: "0330-nokogiri"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Nokogiri.HTML5(input)` is a module method that calls `Nokogiri::HTML5::Document.parse(...)`
(`vendor/nokogiri/v1.19.7/lib/nokogiri/html5.rb:28`), next to the `Nokogiri::HTML5` module.

trails already ports its two siblings that way: `XML` (`packages/nokogiri/lib/xml.ts:30`) and
`HTML4` (`packages/nokogiri/lib/html4.ts:9`) are functions with their constants on them. `HTML5`
(`packages/nokogiri/lib/html5.ts:12`) is a plain object, so `Nokogiri.HTML5(html)` raises
"Nokogiri.HTML5 is not a function" and does not type-check.

`parity/conventions.ts:167` skips the name for `html5.rb` with `NOKOGIRI_NOT_CALLED_REASON`. It now
has a would-be caller: `examples/devise-gallery/test/test-helpers/letter-opener-helper.ts` and
`examples/devise-gallery/test/integration/gallery.test.ts` (trails#11852) use
`Nokogiri.HTML5.parse(...)` instead.

## Acceptance criteria

- [ ] `HTML5` is a function that returns `HTML5.Document.parse(...args)`, in the shape `HTML4` has,
      and keeps `parse`, `fragment`, `readAndEncode`, `reencode` and its constants.
- [ ] The `HTML5` skip entry for `html5.rb` is removed from `parity/conventions.ts`, and
      `pnpm parity:api` credits the method.
- [ ] A test covers `Nokogiri.HTML5(html)`, using the upstream test's name where one calls it.
- [ ] The two devise-gallery files call `Nokogiri.HTML5(...)`.
