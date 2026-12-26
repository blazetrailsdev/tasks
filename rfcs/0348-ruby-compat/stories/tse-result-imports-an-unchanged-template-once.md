---
title: "tse-result-imports-an-unchanged-template-once"
status: draft
updated: 2026-12-26
rfc: "0348-ruby-compat"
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

`packages/ruby-compat/lib/tse.ts:59-86`. The second and every later `result` of one file imports it under a new `?N` query so that a changed template is re-read. Node never frees an ES module, so a server that renders one template per request grows by one module per request.

`ERB#result` evaluates `@src`, which is fixed when the ERB object is built (`vendor/ruby/v3.3.11/lib/erb.rb:425-430`), so a new import is only needed when the file differs from the one already loaded.

## Acceptance criteria

- [ ] Rendering one unchanged file many times imports it once; a test counts the imports.
- [ ] A file rewritten between two `TSE` objects renders its new content.
