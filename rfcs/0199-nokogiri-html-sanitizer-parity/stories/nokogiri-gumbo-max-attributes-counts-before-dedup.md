---
title: "nokogiri: gumbo max_attributes counts tokenizer attributes before dedup"
status: in-progress
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11168
claim: "2026-12-05T21:24:20Z"
assignee: "nokogiri-document-collect-namespaces"
blocked-by: null
closed-reason: null
---

## Context

gumbo checks `max_attributes` in the tokenizer before dropping duplicate attributes, and counts end-tag attributes too (`gumbo-parser/src/tokenizer.c:797-805`). trails' `performParse` walk in `packages/nokogiri/lib/gumbo.ts` counts parse5's `attrs` on the built tree, after parse5 has de-duplicated them, so `<a x x>` with `maxAttributes: 1` raises in nokogiri and not in trails.

## Acceptance criteria

- [ ] The attribute limit counts tokenizer attributes (duplicates and end-tag attributes included), e.g. through parse5's tokenizer hooks.
- [ ] The `@inventedArm attrs — CONVERGEABLE nokogiri-gumbo-max-attributes-counts-before-dedup` receipt in `gumbo.ts` is removed.
