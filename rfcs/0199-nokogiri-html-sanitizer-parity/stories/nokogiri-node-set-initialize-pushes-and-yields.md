---
title: "nokogiri: NodeSet#initialize appends through << and yields; xpath_internal uses the block"
status: done
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11863
claim: "2026-12-25T20:14:43Z"
assignee: "nokogiri-create-entity-structured-error-func"
blocked-by: null
closed-reason: null
---

## Context

Found reading `XML::Searchable` for trails#11851. `NodeSet#initialize` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node_set.rb:22-27`) sets `@document`, decorates, runs `list.each { |x| self << x }`, then `yield self if block_given?`, and `document` is an `attr_accessor`.

trails (`packages/nokogiri/lib/xml/node-set.ts:29-35`) diverges in three ways:

- It appends with `this._list.push(x)`, not `this.push(x)` (the port of `<<`), so a repeated node is kept. `NodeSet.new(d, [d.root, d.root]).length` is 1 in ruby; `new NodeSet(d, [d.root, d.root]).length` is 2 in trails.
- It takes no block.
- `document` is `readonly`, so there is no writer.

Because the block is missing, `xpathInternal` (`packages/nokogiri/lib/xml/searchable.ts:158-174`) reduces with `combined.plus(...)`, building a new NodeSet for each path. Rails (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/searchable.rb:248-261`) fills one set: `NodeSet.new(document) { |combined| paths.each { |path| xpath_impl(...).each { |set| combined << set } } }`.

## Acceptance criteria

- [ ] `NodeSet`'s constructor is `(document, list = [], block?)`, appends through `this.push`, then calls the block with the set; `document` is writable.
- [ ] `xpathInternal` uses the block form and pushes each result, as `xpath_internal` does.
- [ ] A test that fails before the change shows a list with a repeated node gives length 1.
