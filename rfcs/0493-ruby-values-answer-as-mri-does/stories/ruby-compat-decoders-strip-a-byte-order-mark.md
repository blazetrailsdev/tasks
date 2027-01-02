---
title: "ruby-compat's remaining default TextDecoders strip a leading U+FEFF"
status: ready
updated: 2027-01-01
rfc: "0493-ruby-values-answer-as-mri-does"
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

## Context

A default `new TextDecoder()` strips a leading U+FEFF. MRI never drops a
byte-order mark from a String's bytes. trails#9441 fixed the String path
(`scrub`, `encode`, `force_encoding`, `StringValue`). These decoders were
checked there and left as they were:

- `packages/ruby-compat/lib/hash.ts:1215` — a binary key read as a String
- `packages/ruby-compat/lib/json.ts:130` — `JSON.dump` of a binary String
- `packages/ruby-compat/lib/psych/visitors/yaml-tree.ts:267` — `to_yaml` of a binary String
- `packages/ruby-compat/lib/io.ts:1310` — `IO#write` to a stdio file
- `packages/ruby-compat/lib/file.ts:586` — file read decoder
- `packages/ruby-compat/lib/uri/rfc2396-parser.ts:172` — `URI.decode` of `%EF%BB%BF`

`psych/parser.ts:73` is excluded, because libyaml strips a leading BOM itself.
`string/method-table.ts:291` decodes only ASCII bytes, so it is excluded too.

## Acceptance criteria

- Each site keeps a leading U+FEFF, as MRI does, using `ignoreBOM: true`.
- Each site has a test with a leading BOM that fails without the fix.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`File.read` and `JSON` still drop the mark. Ruby with json 3.0.1 keeps it: `JSON.dump("\xEF\xBB\xBFa".b)` gives the bytes `22 EF BB BF 61 22`. json 3.2.0 raises `GeneratorError` there, so pin 3.0.1. The sites are now `hash.ts:1513`, `json.ts:433`, `psych/visitors/yaml-tree.ts:338`, `io.ts:1852` and `:1872`, and `file.ts:796`, all under `packages/ruby-compat/lib/`. `uri/rfc2396-parser.ts` has no such decoder now; look at `uri/common.ts:371`. `to_yaml` of bytes that start with the mark writes `!binary`, so check that site against Ruby first. This story changes the same decoders as `io-read-keeps-invalid-utf8-bytes`, so it comes after it.
