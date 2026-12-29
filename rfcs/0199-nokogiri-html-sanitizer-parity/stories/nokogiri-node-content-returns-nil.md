---
title: "nokogiri-node-content-returns-nil"
status: in-progress
updated: 2026-12-29
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  - nokogiri-node-text-aliases-and-reader-pointer-guards
deps-rfc: []
est-loc: null
priority: null
pr: trails#12033
claim: "2026-12-29T18:45:47Z"
assignee: "nokogiri-node-content-returns-nil"
blocked-by: null
closed-reason: null
---

# `Node#content` returns nil where libxml2 has no content

## Context

`rb_xml_node_content` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:767-781`)
returns `Qnil` when `xmlNodeGetContent` returns NULL, as it does for an `ElementDecl`.
`packages/nokogiri/lib/xml/node.ts:672` returns `""` there and is typed `string`,
so `ElementDecl#content` is `""` where Nokogiri gives `nil`. Found in the review of
trails#12009, which made `content` read through `pointerId`.

NULL is lost in the wrapper: `moveUtf8ToString` in upstream libxml2-wasm's
`libxml2.mjs`, which `packages/libxml2-wasm/package.json`'s `build` copies,
calls `UTF8ToString(0)`, which is `""`. The raw function is not reachable
from nokogiri, so the wrapper has to pass NULL on as `null`.
`xmlNodeGetContent` has other callers, in `outputNode` and its helpers
(`node.ts:1398-1493`).

Typing the reader `string | null` gives 16 type errors in four packages:

- nokogiri: `xml/attr.ts:47`, `xml/text.ts:50`, `xml/node.ts:339` (`innerText`),
  `:669` (`isBlank`), `:701` (`text`), and `test-document.test.ts` in
  `test/html4` and `test/xml`
- activesupport: `lib/xml-mini/nokogiri.ts:85`
- html-sanitizer: `lib/loofah/scrubbers.ts:160`
- sanitize: `lib/sanitize.ts:217`, `lib/transformers/clean-comment.ts:33`,
  `lib/transformers/clean-css.ts:57`

It also makes both `@ts-expect-error TS2416` tags on `EntityDecl#content`
(`xml/entity-decl.ts:37`, `:51`) unnecessary.

## Acceptance criteria

- [ ] `Node#content` returns `null` when `xmlNodeGetContent` returns NULL, and
      `ElementDecl#content` is `null`. A test covers it and fails on the old code.
- [ ] `content`, `innerText` and `text` are typed `string | null` on `Node`.
- [ ] Each caller handles `null` as its Ruby counterpart handles `nil`, not
      with a blanket `?? ""`.
- [ ] The two `@ts-expect-error` tags in `entity-decl.ts` are deleted.
