---
title: "Loofah::HTML5::DocumentFragment carries scrub!/to_text; sanitizers call fragment.scrub!"
status: in-progress
updated: 2026-12-02
rfc: "0123-blocked-convergence-holding"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11006
claim: "2026-12-02T10:56:44Z"
assignee: "loofah-html5-document-fragment-scrub-behavior"
blocked-by: null
closed-reason: null
---

## Context

trails#10264 ported Loofah's `ScrubBehavior` (`vendor/loofah/v2.24.0/lib/loofah/concerns.rb:32-67`)
as free functions taking the receiver first: `ScrubBehavior.Node.scrubBang(self, scrubber)` and
`ScrubBehavior.NodeSet.scrubBang(self, scrubber)` in `packages/html-sanitizer/lib/loofah/concerns.ts`.
`Loofah.html4Fragment` / `html5Fragment` (`packages/html-sanitizer/lib/loofah.ts`) return a plain
Nokogiri `HTML5.DocumentFragment`.

In Loofah, `html5_fragment` returns `Loofah::HTML5::DocumentFragment`
(`vendor/loofah/v2.24.0/lib/loofah/html5/document_fragment.rb`), which includes `TextBehavior`,
`HtmlFragmentBehavior` and `ScrubBehavior::Node` (decorating Nokogiri nodes and node sets). So a Rails
body writes `fragment.scrub!(scrubber)` and `fragment.to_text`. The sanitizer bodies in
`packages/html-sanitizer/lib/sanitizer.ts` (`scrub`, from `rails/html/sanitizer.rb:58-167`) therefore
call `ScrubBehavior.Node.scrubBang(fragment, …)`, not `fragment.scrubBang(…)`.

## Acceptance criteria

- `Loofah::HTML5::DocumentFragment` (and `Loofah::HTML5::Document`) are ported as subclasses of the
  Nokogiri HTML5 classes, including `ScrubBehavior::Node#scrub!` as `scrubBang` and `TextBehavior`
  (`concerns.rb:69-140`: `text`, `to_text`).
- `Loofah.html5Fragment` / `scrubHtml5Fragment` return the Loofah subclass, as `loofah.rb:108-120` does.
- `sanitizer.ts`'s `scrub` bodies and `ScrubBehavior.NodeSet` call `fragment.scrubBang(scrubber)` /
  `node.scrubBang(scrubber)` directly, matching `sanitizer.rb:58-167` and `concerns.rb:43,53`.
- The fragment/text cases from `vendor/loofah/v2.24.0/test/` (html5 fragment and text tests) are
  ported with verbatim names.

## Re-cut 2026-12-02 (trails#11006)

Supersedes the `TextBehavior` and text-test criteria above. They move to
`loofah-concerns-text-and-serialize` (RFC 0199), which already owns
`TextBehavior` (`vendor/loofah/v2.25.3/lib/loofah/concerns.rb:73-123`).

`TextBehavior#text(options = {})` overrides `Nokogiri::XML::Node#text`, which
trails ports as a getter (`packages/nokogiri/lib/xml/node.ts`, `get text`).
TypeScript rejects a method overriding an accessor (TS2423), and no ratified
section covers that case, so it needs an operator ruling before it can land.
The `#text`, `#to_text` and `html5 document` cases of
`vendor/loofah/v2.25.3/test/integration/test_html.rb` (`:23-87`, `:102-150`)
all go through `TextBehavior` and move with it.

- [ ] `Loofah::HTML5::Document` / `DocumentFragment` are subclasses of the Nokogiri HTML5 classes carrying `ScrubBehavior::Node#scrub!` through the document's decorators, with `HtmlDocumentBehavior` and `HtmlFragmentBehavior` ported.
- [ ] `Loofah.html5Fragment` / `scrubHtml5Fragment` return the Loofah subclass.
- [ ] `sanitizer.ts`'s `scrub` bodies and `ScrubBehavior.NodeSet` call `scrubBang` on the receiver.
- [ ] The `html5 fragment` `#to_s` and `encoding` cases of `test_html.rb` (`:8-21`, `:89-99`) are ported.
