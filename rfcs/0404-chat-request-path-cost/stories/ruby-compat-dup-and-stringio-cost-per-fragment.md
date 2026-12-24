---
title: "ruby-compat-dup-and-stringio-cost-per-fragment"
status: in-progress
updated: 2026-12-24
rfc: "0404-chat-request-path-cost"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11817
claim: "2026-12-24T19:14:32Z"
assignee: "nokogiri-cpu-share-target-on-the-bench-rig"
blocked-by: null
closed-reason: null
---

## Context

Action Text's `Fragment#update` and `Fragment#toHtml` (`packages/actiontext/lib/fragment.ts:39-43`,
`:59-61`) run per message. In a plain-node profile of an undecorated one-line HTML5 fragment
(trails#11798), about three quarters of `dup` and more than half of `toHtml` was `ruby-compat` and
garbage collection, not `nokogiri`:

- `dup`: `_plainDataClone` 24%, `initCopyHook` 10%, `rbGetAllocFunc` 3%, `rbObjDup` 2%
  (`packages/ruby-compat/lib/include.ts:1672`, `:1940`, and `lib/ivar-table.ts:64`), garbage
  collection 27%.
- `toHtml`: `Node#serialize` (`packages/nokogiri/lib/xml/node.ts:844`) writes each child to its own
  `StringIO`, as `Nokogiri::XML::Node#serialize` does. The HTML goes from string to bytes in
  `StringIO#write` (`packages/ruby-compat/lib/string-io.ts:123`), is copied in `StringIO#string`
  (`:83`), and is decoded back in `forceEncoding` (`lib/string/force-encoding.ts`). Those with
  `Encoding.find` and Node's encoder are about half of the time.

## Acceptance criteria

- `rbObjDup` of a wrapper with plain data fields, and a UTF-8 `StringIO` write then read, are
  measured before and after with `DocumentFragment#dup (text)` and `DocumentFragment#to_html (text)`
  in `scripts/bench/nokogiri-html5-fragment.mts`.
- Any fast path kept is measured alone and carries its `@perf` receipt. Changes that read as noise
  are dropped.
- Names and behavior are unchanged: `initializeDup` / `initializeCopy` dispatch, the bytes
  `StringIO` answers, and what `forceEncoding` does with invalid UTF-8.
