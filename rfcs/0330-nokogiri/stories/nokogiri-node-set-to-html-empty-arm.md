---
title: "Port NodeSet#to_html's empty-set arm"
status: draft
updated: 2026-12-22
rfc: "0330-nokogiri"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`NodeSet#to_html` has an arm for an empty set: it answers `""` encoded to `options[:encoding]`, else `document.encoding` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node_set.rb:343-356`). `toHtml` in `packages/nokogiri/lib/xml/node-set.ts` has only the `map { to_html }.join` arm.

The result is `""` either way, but Ruby raises `ConverterNotFoundError` for an unknown encoding on an empty set and trails does not. The arm was written in trails#11723 and dropped in review as out of scope. That draft returned `encode("", encoding)`, which is a `Uint8Array` for a non-UTF-8 encoding; the port must return a string.

## Acceptance criteria

- [ ] `toHtml` takes the `empty?` arm with `options.encoding`, then `document.encoding`, as `node_set.rb:349-352` does, and returns a JS string.
- [ ] A test covers an empty set with no encoding, with `encoding: "UTF-16"`, and with an unknown encoding.
