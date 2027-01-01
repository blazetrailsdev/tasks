---
title: "ruby-compat's remaining default TextDecoders strip a leading U+FEFF"
status: draft
updated: 2026-12-07
rfc: "0000-ruby-values-answer-as-mri-does"
cluster: text-and-serialization
packages: ["ruby-compat"]
deps: ["io-read-keeps-invalid-utf8-bytes"]
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Problem

A default `new TextDecoder()` strips a leading U+FEFF. MRI never drops a
byte-order mark from a String's bytes. trails#9441 fixed the String path
(`scrub`, `encode`, `force_encoding`, `StringValue`). These decoders were
checked there and left as they were:

- `packages/ruby-compat/src/hash.ts:1215` — a binary key read as a String
- `packages/ruby-compat/src/json.ts:130` — `JSON.dump` of a binary String
- `packages/ruby-compat/src/psych/visitors/yaml-tree.ts:267` — `to_yaml` of a binary String
- `packages/ruby-compat/src/io.ts:1310` — `IO#write` to a stdio file
- `packages/ruby-compat/src/file.ts:586` — file read decoder
- `packages/ruby-compat/src/uri/rfc2396-parser.ts:172` — `URI.decode` of `%EF%BB%BF`

`psych/parser.ts:73` is excluded, because libyaml strips a leading BOM itself.
`string/method-table.ts:291` decodes only ASCII bytes, so it is excluded too.

## Acceptance criteria

- Each site keeps a leading U+FEFF, as MRI does, using `ignoreBOM: true`.
- Each site has a test with a leading BOM that fails without the fix.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`File.read` and `JSON` still drop it. This story changes the same decoders as `io-read-keeps-invalid-utf8-bytes`, so it comes after it.
