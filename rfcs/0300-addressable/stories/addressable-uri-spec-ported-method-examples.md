---
title: "addressable-uri-spec-ported-method-examples"
status: draft
updated: 2026-12-18
rfc: "0300-addressable"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

These `uri_spec.rb` examples in `packages/addressable/parity.config.ts` call only methods trails has already ported in `packages/addressable/lib/uri.ts`, but none of them is about normalization, so the `addressable-uri-normalization` story left them out (`vendor/addressable/addressable-2.10.0/spec/addressable/uri_spec.rb`):

- `when parsed from 'mailto:?to=addr1@an.example,addr2@an.example'` › "should have the To: field value parameterized" (`:1707`, `query_values(Hash)`)
- "when a setter raises an error": the three `defer_validation` rollback examples (`:2439`-`:2463`, their `snapshot` helper)
- "when deferring validation": "defers validation within the block", "always resets deferral afterward", "returns nil" (`:8168`-`:8179`)
- `when parsed from 'http://user:pass@example.com/path/to/resource?query=x#fragment'` › "should have the correct scheme and authority after nil assignment" (`:4992`, `site=`)
- "when parsing a non-String object" › "should raise a TypeError for objects than cannot be converted" (`:7010`)
- "when unencoding a multibyte string" › "should result in correct percent encoded sequence as a URI" (`:7311`)
- "when parsed with empty port": both examples (`:3997`, `:4001`)
- "when given a port": the largest-port examples (`:8553`-`:8596`)

## Acceptance criteria

- Each example is ported under its Rails name and removed from `parity.config.ts`, or it fails and is filed against the method it shows is wrong.
