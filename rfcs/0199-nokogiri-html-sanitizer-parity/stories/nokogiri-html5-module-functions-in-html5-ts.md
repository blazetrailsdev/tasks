---
title: "nokogiri: seat HTML5.parse/fragment/read_and_encode/reencode in html5.ts"
status: in-progress
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11168
claim: "2026-12-05T21:24:20Z"
assignee: "nokogiri-document-collect-namespaces"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package nokogiri --missing` reports `html5.rb` → `html5.ts` at 0/4: `parse`, `fragment`, `read_and_encode`, `reencode` (`vendor/nokogiri/v1.19.7/lib/nokogiri/html5.rb`). The functions exist, but in the wrong file: `HTML5.readAndEncode` and `reencode` are defined in `packages/nokogiri/lib/namespaces.ts:42-70`, and `HTML5.parse` / `HTML5.fragment` are not seated from an `html5.ts` at all (`packages/nokogiri/lib/` has no `html5.ts`).

## Acceptance criteria

- [ ] `packages/nokogiri/lib/html5.ts` mirrors `lib/nokogiri/html5.rb`: `HTML5.parse`, `HTML5.fragment`, `HTML5.readAndEncode` and the private `reencode`, in Ruby's order, seated on `Nokogiri.HTML5`.
- [ ] `namespaces.ts` keeps only the namespace declarations.
- [ ] `html5.rb` reads 4/4 in `pnpm parity:api --package nokogiri`.
