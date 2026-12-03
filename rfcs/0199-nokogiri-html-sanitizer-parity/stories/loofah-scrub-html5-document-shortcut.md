---
title: "Loofah.html5_document / scrub_html5_document shortcuts and their parse-and-scrub test"
status: in-progress
updated: 2026-12-03
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: 6
pr: trails#11058
claim: "2026-12-03T17:11:43Z"
assignee: "loofah-text-behavior-text-accessor-and-newline-scrubber"
blocked-by: null
closed-reason: null
---

## Context

`packages/html-sanitizer/lib/loofah.ts` ports `Loofah.html5_fragment` and
`Loofah.scrub_html5_fragment`, but not their document twins from
`vendor/loofah/v2.25.3/lib/loofah.rb`: `Loofah.html5_document(*args, &block)`,
which is `Loofah::HTML5::Document.parse(*args, &block)`, and
`Loofah.scrub_html5_document(string_or_io, method)`, which is
`html5_document(string_or_io).scrub!(method)`.

trails#10967 left the matching test unported:
`vendor/loofah/v2.25.3/test/integration/test_scrubbers.rb:83-94`,
`#scrub_html5_document` "is a shortcut for parse-and-scrub". It stubs
`Loofah::HTML5::Document.parse` with a mock and verifies `scrub!` with `[:method]`.
The ported `#scrub_html5_fragment` test in
`packages/html-sanitizer/test/loofah/integration/test-scrubbers.test.ts`
(a `vi.spyOn` on `parse` and on `ScrubBehavior.Node.scrubBang`) is the template.

## Acceptance criteria

- `Loofah.html5Document` and `Loofah.scrubHtml5Document` are on `LoofahModule` in
  `loofah.ts`. Each is a one-line body mirroring `loofah.rb`, with the scrub
  going through `ScrubBehavior.Node.scrubBang`.
- `#scrub_html5_document` "is a shortcut for parse-and-scrub" is ported
  verbatim under `IntegrationTestScrubbers › scrubbing shortcuts`, with one
  assertion, as Rails' `mock_doc.verify` makes one.
