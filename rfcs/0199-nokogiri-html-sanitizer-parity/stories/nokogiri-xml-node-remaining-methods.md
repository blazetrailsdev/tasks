---
title: "nokogiri-xml-node-remaining-methods"
status: done
updated: 2026-11-30
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 400
priority: 2
pr: trails#10924
claim: "2026-11-29T23:43:38Z"
assignee: "nokogiri-document-create-node-blocks"
blocked-by: null
closed-reason: null
---

## Context

`lib/nokogiri/xml/node.rb` is 49/79 on `parity:api --package nokogiri`. Missing: `prepend_child`, `wrap`, `add_previous_sibling`, `add_next_sibling`, `before`, `after`, `replace`, `add_sibling`, `next`, `next=`, `remove`, `inner_text`, `elements`, `attributes`, `keys`, `each`, `remove_attribute`, `delete`, `get_attribute`, `attr`, `set_attribute`, `matches?`, `parse`, `html?`, `description`, `traverse`, `accept`, `canonicalize`, `do_xinclude` (arm blocked: see `nokogiri-do-xinclude-safe-copy-arm`), `inspect_attributes`. Some may exist under a non-Rails name; rename rather than duplicate. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] Every listed method except `do_xinclude` is ported on `XmlNode` in `packages/nokogiri/lib/xml/node.ts` with nokogiri's names and arities.
