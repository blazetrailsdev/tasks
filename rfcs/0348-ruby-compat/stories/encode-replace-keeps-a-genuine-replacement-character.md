---
title: "encode: keep a genuine U+FFFD when the source also has invalid bytes"
status: draft
updated: 2026-12-25
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`encode` in `packages/ruby-compat/lib/string/encode.ts:109-117` decodes a
multi-byte source with `TextDecoder`. When the bytes hold an invalid sequence
and `invalid: ":replace"` is given, it decodes again without `fatal` and
replaces every `U+FFFD` in the result with `replace`. `TextDecoder` writes the
same `U+FFFD` for an invalid sequence as a genuine one in the source, so a
genuine `U+FFFD` is replaced too. Valid input is not affected.

MRI replaces only at the point where the conversion fails
(`output_replacement_character`, `vendor/ruby/v3.3.11/transcode.c:2291`, called
from the `:invalid` arms at `:1506` and `:1517`), so the genuine character stays.

Example: the UTF-16LE bytes of `"a\uFFFD"` followed by a lone surrogate, encoded
to UTF-8 with `replace: ""`, give `"a"` here where MRI keeps the `U+FFFD`.
`Flipper::Typecast.to_feature_name` reaches this
(`vendor/flipper/v1.5.1/lib/flipper/typecast.rb:99`).

Found in the review of trails#11866.

## Acceptance criteria

- [ ] Only invalid sequences are replaced; a genuine `U+FFFD` in the same source
      is kept, for UTF-16LE, UTF-16BE, UTF-16 with a BOM and GB18030.
- [ ] A test covers a source holding both, with its expected value taken from
      ruby 3.3.11, for `replace: ""` and for a longer `replace`.
