---
title: "nokogiri-save-with-zero-is-kept"
status: draft
updated: 2026-12-22
rfc: "0330-nokogiri"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Ruby treats `0` as truthy, so `save_with: 0` (no FORMAT, no declaration flags) is kept by `options[:save_with] ||= SaveOptions::DEFAULT_XML` and by `options[:save_with] || options[1] || SaveOptions::FORMAT` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node.rb:1455,1500,1541,1677-1682`, `lib/nokogiri/html5/node.rb:48`).

trails ports these with JS `||=` / `||` / `!`, which discard `0`: `packages/nokogiri/lib/xml/node.ts` (`toXml`, `writeXmlTo`, `writeTo`, the `saveOption` default helper) and `packages/nokogiri/lib/html5/node.ts` (`writeTo`). `node.toXml({ saveWith: 0 })` on `<o><p/></o>` therefore returns indented output. Found while testing trails#11723.

## Acceptance criteria

- [ ] Each `save_with` / positional-option default in both files falls back only on `null` / `undefined`, so `0` is kept.
- [ ] A test covers `toXml({ saveWith: 0 })` returning unformatted output.
