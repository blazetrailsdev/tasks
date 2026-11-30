---
title: "nokogiri-xml-node-set-remaining-methods"
status: done
updated: 2026-11-30
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-xml-node-remaining-methods"]
deps-rfc: []
est-loc: 250
priority: 3
pr: trails#10936
claim: "2026-11-30T11:43:40Z"
assignee: "nokogiri-port-test-document-rb-1"
blocked-by: null
closed-reason: null
---

## Context

`lib/nokogiri/xml/node_set.rb` is 25/43 on `parity:api --package nokogiri`. Missing: `index`, `before`, `after`, `remove`, `at`, `filter`, `attr`, `set`, `attribute`, `remove_attribute`, `inner_text`, `inner_html`, `wrap`, `to_ary`, `pop`, `shift`, `children`, `reverse`. Several delegate to `Node` methods from `nokogiri-xml-node-remaining-methods`. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] The 18 methods are ported on `NodeSet` in `packages/nokogiri/lib/xml/node-set.ts`.
