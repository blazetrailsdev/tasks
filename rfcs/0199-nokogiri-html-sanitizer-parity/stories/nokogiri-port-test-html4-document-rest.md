---
title: "nokogiri-port-test-html4-document-rest"
status: in-progress
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-port-test-html4-document-and-fragment"]
deps-rfc: []
est-loc: 635
priority: null
pr: trails#11837
claim: "2026-12-25T02:44:41Z"
assignee: "nokogiri-port-test-html4-document-rest"
blocked-by: null
closed-reason: null
---

## Context

Split from `nokogiri-port-test-html4-document-and-fragment` for the LOC ceiling. That story's PR ported part of
`vendor/nokogiri/v1.19.7/test/html4/test_document.rb` in `packages/nokogiri/test/html4/test-document.test.ts`.
Left over: `:11-74`, `:238-708`, `:723-759`, the `.parse` kwarg, "sets the test up correctly" and
"ill-formed < character" examples of `:784-886`, and `subclassing` (`:888-942`).

A port of the whole file, about 635 changed lines and passing under vitest, is commit 483efe7ea7 on the local branch
`nokogiri-port-test-html4-document-and-fragment-rest-wip` (in the shared trails clone, not pushed).
Cherry-pick it onto `main` once the parent PR has merged. `node ownership after dup` is skipped there, waiting for
`Node#parse` (`nokogiri-xml-node-parse-in-context`).

## Acceptance criteria

- Every test of `test_document.rb` is ported under its name.
- The `/html4/test_document.rb` row is deleted from `packages/nokogiri/parity.config.ts`, and
  `pnpm parity:changed` passes. The `html.encoding.name` assertion of `:743` is a receipt
  (docs/porting/strings.md, "A String has no encoding tag either").
