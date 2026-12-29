---
title: "A translated subtree writes its Symbol keys by name in JSON"
status: in-progress
updated: 2026-12-29
rfc: "0316-i18n"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12000
claim: "2026-12-29T04:02:56Z"
assignee: "a-translated-subtree-writes-its-symbol-keys-by-name-in-json"
blocked-by: null
closed-reason: null
---

## Context

`t("date")` answers a subtree whose keys are spelled `":name"`, because the
Simple backend stores `deep_symbolize_keys` output and `symbolizeKeys` keeps the
colon form (RFC 0149). RFC 0466 made JSON generation read only a JS symbol key
as a Symbol (`packages/ruby-compat/lib/json.ts` `hashPairs`,
`packages/ruby-compat/lib/hash.ts` `toJSON`), so `render json: t("date")` now
writes `{":formats": …}`. Ruby writes `{"formats": …}`: the store's keys are
Symbols (`vendor/i18n/v1.14.8/lib/i18n/backend/simple.rb:36-46`
`store_translations`, `Utils.deep_symbolize_keys`) and `json` names a key with
`to_s` (`vendor/ruby/v3.3.11/ext/json/generator/generator.c:837`).

A translation is data, so by the rule in the root CLAUDE.md a Symbol key of a
subtree is `Symbol.for("formats")`. The same holds for any `symbolizeKeys` or
`JSON.parse(…, { symbolizeNames: true })` result that is written out again.

## Acceptance criteria

- [ ] `JSON.generate(t("date"))` and `render json: t("date")` write bare keys.
- [ ] A String key `":)"` keeps its colon in the same output.
- [ ] Every reader of a subtree by `":name"` in `packages/*/lib` is found and changed with the store.
