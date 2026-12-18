---
title: "Port JSON::Coder's options, dump io and load (json common.rb:838-872)"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new feature with no caller"
---

## Context

trails#11547 ported `JSON::Coder` into `packages/ruby-compat/lib/json.ts` with only its `as_json` block: `new JSON.Coder(asJson)`. The json gem's constructor (`vendor/json/v3.0.1/lib/json/common.rb:838-852`) is `initialize(object_class: nil, array_class: nil, on_load: nil, **options, &as_json)`. It builds a parser config from `PARSER_OPTIONS` (`:793-805`), including `on_load` via `ParserOptions.on_load`, and a frozen strict `State` from the remaining generator options (`:807-812`, `:846-851`). `Coder#load` / `#parse` (`:868-871`) are unported, and `dump(object, io = nil)` (`:859-862`) has no `io` argument.

## Acceptance criteria

- [ ] `JSON.Coder`'s constructor takes the gem's options object (`objectClass`, `arrayClass`, `onLoad`, the parser options and the generator options) in Ruby's order, with the block last.
- [ ] `dump` honors the generator options the strict generator reads (`maxNesting`, `allowNan`, `scriptSafe`), and `dump(object, io)` writes to `io`.
- [ ] `load` / `parse` are ported over `JSON.parse` with the coder's parser options.
- [ ] Each part cites `vendor/json/v3.0.1/lib/json/common.rb:LINE`, and there are tests in `packages/ruby-compat/test/json.trails.test.ts`.
