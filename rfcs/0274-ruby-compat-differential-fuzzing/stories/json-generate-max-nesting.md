---
title: "json-generate-max-nesting"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11138
claim: "2026-12-05T04:28:42Z"
assignee: "compat-fuzz-specs-hash"
blocked-by: null
closed-reason: null
---

## Context

`JSON.generate`'s default state sets `max_nesting = 100`
(`vendor/ruby/v3.3.11/ext/json/generator/generator.c:711`), and
`generate_json_object` / `generate_json_array` raise `NestingError`
"nesting of %ld is too deep" past it (`generator.c:889-896`).
`NestingError < ParserError < JSONError` (`ext/json/lib/json/common.rb:150-154`).
`packages/ruby-compat/lib/json.ts` spells `ParserError` as JS `SyntaxError`, so
`NestingError` has no faithful parent until `ParserError` is ported as
`JSON::ParserError < JSONError`. `generateJson` recurses without a limit.

## Acceptance criteria

- [ ] `JSON::ParserError` and `JSON::NestingError` are ported with Ruby's hierarchy, and `parse` raises `ParserError`.
- [ ] `generateJson` and `prettyGenerate` carry `depth` and raise `NestingError` past `max_nesting`.
- [ ] A compat-fuzz regression pins `JSON.generate` of 101 nested arrays.
