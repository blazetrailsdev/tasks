---
title: "ruby-compat: to_sym of bytes that are not UTF-8 reads different Strings as one Symbol"
status: draft
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`String#to_sym` (`rb_str_intern`, `vendor/ruby/v3.3.11/symbol.c:862`) keeps the bytes and the encoding of its receiver, so `"\xff".b.to_sym == "\xfe".b.to_sym` is false. trails' `toSym` reads a `Uint8Array` through `stringValue` (`packages/ruby-compat/lib/object.ts`, the `Uint8Array` arm of `toSym`), which decodes with replacement: the bytes `FF` and `FE` both answer `":\uFFFD"`. Before trails#12201 the call raised `NoMethodError`, so reading two Strings as one Symbol is new there. No lib caller was found that passes such bytes. Found in the review of trails#12201.

Converged shape: two byte strings that differ never answer one Symbol. A Symbol is a JS string (RFC 0466), so bytes that are not valid UTF-8 need either a spelling that keeps them apart or a raise. The story picks one and says why in its PR.

## Acceptance criteria

- [ ] `toSym` of the bytes `FF` and of `FE` are not one Symbol, and neither equals `toSym("\uFFFD")`.
- [ ] `toSym` on the bytes of valid UTF-8, `Any` and `é` included, keeps its current answer.
- [ ] A trails test covers both, with MRI's answers.
