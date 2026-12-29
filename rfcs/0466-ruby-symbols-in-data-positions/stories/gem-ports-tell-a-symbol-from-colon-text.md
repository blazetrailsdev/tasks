---
title: "hashie, oauth2, paper_trail and lograge: a colon in a key or value is text"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: values
packages: ["hashie", "oauth2", "paper-trail", "lograge"]
deps: ["ruby-compat-core-answers-a-js-symbol", "hash-key-conversion-keeps-a-leading-colon"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12000
claim: "2026-12-28T16:07:13Z"
assignee: "gem-ports-tell-a-symbol-from-colon-text"
blocked-by: null
closed-reason: null
---

## Context

These ports convert keys that come from tokens, records or log data, and strip a leading colon:

- `packages/hashie/lib/mash.ts:177,353,421,431,439,465`, `hash.ts:30`, `utils.ts:31`,
  `extensions/stringify-keys.ts:22`, `extensions/pretty-inspect.ts:31,33`
  (`vendor/hashie/v5.2.0/lib/hashie/mash.rb:603`)
- `packages/oauth2/lib/access-token.ts:291`, `snaky-hash/snake.ts:62`, `strategy/auth-code.ts:33`
- `packages/paper-trail/lib/reifier.ts:113`
- `packages/lograge/lib/formatters/helpers/safe-json.ts:56`

`packages/hashie/CLAUDE.md` rules that a Symbol key keeps its colon. This RFC replaces that ruling.

## Acceptance criteria

- [ ] Each site above changes only a JS symbol. A string key keeps its colon.
- [ ] A `Hashie.Hash` Symbol key is a JS symbol, and `to_hash(symbolize_keys: true)` answers JS symbol keys.
- [ ] The specs of the four packages pass with names unchanged.
