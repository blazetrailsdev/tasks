---
title: "Psych::Parser rejects a flow-mapping key that spans lines or exceeds 1024 characters"
status: draft
updated: 2026-12-24
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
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

libyaml drops a possible simple key once the scanner is on a later line than the key's start, or
more than 1024 characters past it (`vendor/libyaml/0.2.5/src/scanner.c:1057-1088`,
`yaml_parser_stale_simple_keys`). Psych raises the result as `Psych::SyntaxError`.
`Psych::Parser#_nativeParse` (`packages/ruby-compat/lib/psych/parser.ts:74`) has no such check for
flow mappings: the npm `yaml` backend accepts these keys, so the document loads. Measured on
2026-12-24 with ruby 3.3.11 and trails at the head of trails#11819:

| source                            | `ruby -ryaml` | trails                     |
| --------------------------------- | ------------- | -------------------------- |
| `{"k\nl": 1}`                     | SyntaxError   | `{"k l"=>1}`               |
| `a:\n  b: {"k\nl": 1}`            | SyntaxError   | `{"a"=>{"b"=>{"k l"=>1}}}` |
| `{k\n l: 1}`                      | SyntaxError   | `{"k l"=>1}`               |
| `{kkk…: 1}`, a 1100-character key | SyntaxError   | loads                      |

Ruby's message each time is `did not find expected ',' or '}' while parsing a flow mapping`, at the
position of the `{`.

The gap predates trails#11819, except the nested row: that PR lets a quoted scalar continue on a
less-indented line, as libyaml does (`scanner.c:3025`), and the indent check it lifted used to
reject that source by accident.

Related: `psych-parser-rejects-control-characters`, also input that libyaml rejects and trails
loads, was closed in triage on 2026-12-18 as a strictness nicety.

## Acceptance criteria

- [ ] `Psych::Parser` applies the two limits of `yaml_parser_stale_simple_keys` to an implicit
      flow-mapping key, quoted or plain, top-level or nested, and raises `Psych::SyntaxError` with
      libyaml's problem, context, line and column.
- [ ] An explicit key (`{? "k\nl" : 1}`) and a multi-line flow value (`{a: "k\nl"}`) still load, as
      in Ruby.
- [ ] A test covers each row of the table, and fails without the change.
