---
title: "Keep an empty indent_text and encoding in Node#write_to and serialize"
status: draft
updated: 2026-12-23
rfc: "0330-nokogiri"
cluster: null
packages: ["nokogiri"]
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

`Node#writeTo` and `Node#serialize` read options with `||`, so an empty string is replaced by the default. In Ruby `""` is truthy and is kept. trails#11756 fixed the same fault for `saveWith: 0` and left these:

- `packages/nokogiri/lib/xml/node.ts`: `opts.indentText || " "`, `opts.encoding || opts[0] || document.encoding` in `writeTo`; `options.encoding ||=` and `options.encoding || "UTF-8"` in `serialize`.
- `packages/nokogiri/lib/html5/node.ts`: `opts.indentText || " "`, `opts.encoding || opts[0]` and `encoding ||= ...` in `writeTo`.

Rails side: `vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node.rb:1492-1503` (`write_to`), `node.rb:1417-1440` (`serialize`), `lib/nokogiri/html5/node.rb:40-60` (`write_to`).

In nokogiri 1.19.4, `Nokogiri::XML("<a><b/></a>").to_xml(indent_text: "")` puts `<b/>` on its own line with no indentation. trails indents it by two spaces.

Converged shape: `??` in place of `||` and `||=` for these options, with an explicit `false` still falling through where Ruby's `||` lets it.

## Acceptance criteria

- [ ] `indentText: ""` gives the output Ruby gives, for XML and HTML5 nodes, with a test that fails before the change.
- [ ] `encoding: ""` behaves as in Ruby in `writeTo` and `serialize`, checked against the vendored gem.
