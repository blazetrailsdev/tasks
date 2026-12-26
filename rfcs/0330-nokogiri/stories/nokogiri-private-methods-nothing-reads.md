---
title: "The private methods of nokogiri nothing reads have their Ruby callers checked"
status: draft
updated: 2026-12-26
rfc: "0330-nokogiri"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:dead` (trails#11901) counts these as `unreadPrivate`: Ruby makes the method private and
no package's source reads, spells or builds its name, so the port is reached by nothing but tests.

| port                                                                                            | Ruby                                                                |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `DocumentFragment#namespaceDeclarations` (`packages/nokogiri/lib/xml/document-fragment.ts:143`) | `vendor/nokogiri/v1.19.7/lib/nokogiri/xml/document_fragment.rb:268` |

Its one Ruby caller is the JRuby branch of `DocumentFragment#initialize` (`document_fragment.rb:97-100`).

## Acceptance criteria

- Each row has its Ruby callers checked, `send` and names built at run time included. Where Ruby has a caller
  the port goes round, that caller calls the method, and its mark in `dead-port-mark.json` falls by one.
- A row Ruby's own source never calls either stays, as Rails has it. When only such rows are left, the
  story closes `PERMANENT:` with the caller or the lack of one named for each.
