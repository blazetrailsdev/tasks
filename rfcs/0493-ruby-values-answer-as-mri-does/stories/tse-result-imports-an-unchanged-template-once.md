---
title: "TSE#result imports an unchanged template once"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: native-js-and-speed
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12201
claim: "2027-01-02T01:51:47Z"
assignee: "big-decimal-rounds-an-integer-to-the-precision-argument"
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/tse.ts:59-86`. The second and every later `result` of one file imports it under a new `?N` query so that a changed template is re-read. Node never frees an ES module, so a server that renders one template per request grows by one module per request.

`ERB#result` evaluates `@src`, which is fixed when the ERB object is built (`vendor/ruby/v3.3.11/lib/erb.rb:425-430`), so a new import is only needed when the file differs from the one already loaded.

## Acceptance criteria

- [ ] Rendering one unchanged file many times imports it once; a test counts the imports.
- [ ] A file rewritten between two `TSE` objects renders its new content.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running a local build that has the same code. Where this note and the text above disagree, this note is current.

Five calls of `result` on one unchanged file import it five times.
