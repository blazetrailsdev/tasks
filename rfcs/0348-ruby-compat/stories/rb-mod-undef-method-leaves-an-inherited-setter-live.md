---
title: "rb-mod-undef-method-leaves-an-inherited-setter-live"
status: draft
updated: 2026-12-26
rfc: "0348-ruby-compat"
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

`rbModUndefMethod(klass, "name=")` (`packages/ruby-compat/lib/object.ts:1433`) records the undef and seats an `undefined` member under the string `"name="`, which `rbFSend` and `rbObjRespondTo` read. It leaves an inherited `set name` accessor live, so a native assignment still enters the inherited setter. For `name` it already seats an own accessor that keeps the other half.

`packages/nokogiri/lib/xml/document.ts` undefines `"defaultNamespace="` as `vendor/nokogiri/v1.19.7/lib/nokogiri/xml/document.rb:434` does. `doc.defaultNamespace = "u"` runs `Node`'s setter and fails with `this.addNamespaceDefinition is not a function`. Ruby 3.3.11 raises `NoMethodError`: "undefined method 'default_namespace=' for an instance of Nokogiri::XML::Document". `Module#undef_method` is `vendor/ruby/v3.3.11/vm_method.c:1973`.

## Acceptance criteria

- [ ] After `rbModUndefMethod(klass, "name=")`, `obj.name = value` raises `NoMethodError` with Ruby's message, and an inherited `name` reader still answers.
- [ ] `doc.defaultNamespace = "u"` on an `XML::Document` raises that error, with a test.
- [ ] A subclass that defines `set name` again gets its own setter.
