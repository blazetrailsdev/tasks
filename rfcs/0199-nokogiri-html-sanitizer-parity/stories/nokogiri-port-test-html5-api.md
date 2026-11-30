---
title: "nokogiri-port-test-html5-api"
status: done
updated: 2026-11-30
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 500
priority: 3
pr: trails#10924
claim: "2026-11-29T23:43:38Z"
assignee: "nokogiri-document-create-node-blocks"
blocked-by: null
closed-reason: null
---

## Context

`vendor/nokogiri/v1.19.7/test/html5/test_api.rb` → `packages/nokogiri/test/html5/test-api.test.ts` is 0/55 matched on `parity:test --package nokogiri`. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] The 55 tests are ported with nokogiri's names (rename existing equivalents rather than duplicating).
