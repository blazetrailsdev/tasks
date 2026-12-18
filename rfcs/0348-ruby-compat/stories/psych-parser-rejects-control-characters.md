---
title: "Psych::Parser rejects control characters as libyaml's reader does"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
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
closed-reason: "triage 2026-12-18: strictness nicety"
---

## Context

libyaml's reader rejects a character outside YAML's printable set before any event is emitted
(`vendor/libyaml/0.2.5/src/reader.c:402-419`), and psych raises that as `Psych::SyntaxError`
through `make_exception` (`vendor/ruby/v3.3.11/ext/psych/psych_parser.c:80-100`).
`Psych::Parser#_nativeParse` (`packages/ruby-compat/lib/psych/parser.ts:68`) has no such check: the
npm `yaml` backend accepts these characters, so the document loads. Measured on 2026-12-14:

| source      | `ruby -ryaml` 3.3.11                                       | trails          |
| ----------- | ---------------------------------------------------------- | --------------- |
| `"a: \x01"` | SyntaxError "control characters are not allowed", offset 3 | `{"a"=>"\x01"}` |
| `"a: \x7f"` | the same, offset 3                                         | `{"a"=>"\x7F"}` |
| `"a: ￾"`    | the same, offset 3                                         | `{"a"=>"￾"}`    |

All three report line 1, column 1. trails#11431 ported the reader's other five checks, but only for
a byte source that fails to decode: they sit in the `catch` of the fatal `TextDecoder` call. So for
the bytes `"a: \x01\xff"` Ruby reports the control character at offset 3 and trails reports the
invalid leading octet at offset 4. A JS string source and well-formed bytes are never checked.

## Acceptance criteria

- [ ] `Psych::Parser` raises `Psych::SyntaxError` with the problem "control characters are not
      allowed", line 1, column 1 and the byte offset libyaml reports, for both a string and a byte
      source, using the allowed ranges at `reader.c:408-413`.
- [ ] The check runs in the reader's order, so `"a: \x01\xff"` reports the control character.
- [ ] `\t`, `\n`, `\r`, `\u0085` and an astral character such as an emoji pass the check.
- [ ] The offset after a multibyte character is compared with `ruby -ryaml`, and the new tests fail
      without the change.
