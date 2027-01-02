---
title: "ordered-options-assignment-to-a-method-name-stores-no-option"
status: draft
updated: 2027-01-02
rfc: "0299-activesupport"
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

`OrderedOptions` answers an unknown name through a Proxy at the top of its prototype chain (`packages/activesupport/lib/ordered-options.ts:219`, the `set` trap). A name the class defines as a method is found on `OrderedOptions.prototype` first, so assigning it creates an own property and never reaches the trap.

In Rails `name=` is a different method from `name`, so it always reaches `method_missing`, which stores the key (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/ordered_options.rb:49-51`). `options.hash = 5; options[:hash]` is `5`.

In trails, after `options.hash = 5`, `options.get("hash")` is `undefined` and the own property shadows the method, so `rbHash(options)` no longer calls it. Every method name on the class behaves this way (`dup`, `each`, `dig`, `equals`, `toH`, ...). trails#12213 added `hash` and `eql` to that list.

## Acceptance criteria

- Assigning any name the class defines as a method stores an option under that name, and `get` reads it back.
- The method still answers after the assignment, as it does in Ruby.
- A trails test covers `hash`, `dup` and `each` on `OrderedOptions` and `InheritableOptions`, and fails on the old code.
