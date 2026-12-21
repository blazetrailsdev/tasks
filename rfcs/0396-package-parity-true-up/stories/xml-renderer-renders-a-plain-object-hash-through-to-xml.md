---
title: "actionpack: the xml renderer renders a plain-object Hash through Hash#to_xml"
status: in-progress
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11650
claim: "2026-12-21T01:29:06Z"
assignee: "autorun-gives-vitest-no-controller-test-case"
blocked-by: null
closed-reason: null
---

## Context

Rails' `xml` renderer is `xml.respond_to?(:to_xml) ? xml.to_xml(options) : xml`
(`vendor/rails/v8.0.5.2/actionpack/lib/action_controller/metal/renderers.rb:177`).
With `active_support/core_ext` loaded, a `Hash` answers `to_xml`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/core_ext/hash/conversions.rb`),
so `render xml: { name: "David" }` renders `<hash><name>David</name></hash>`.

trails' renderer (`packages/actionpack/lib/action-controller/metal/renderers.ts`,
`Renderers.add("xml", …)`) asks `rbObjRespondTo(xml, "toXml")`. A plain JS object
(trails' spelling of a Ruby Hash) answers `false`, so the object is returned
unrendered as the response body. trails#11267 fixed the same gap for a native
Array, which now goes through `ARRAY_METHOD_TABLE.toXml` when it has no `toXml`
of its own; the Hash arm was left as found. The Hash `toXml` port is exported
from `@blazetrails/activesupport` (`packages/activesupport/lib/hash-utils.ts`).

## Acceptance criteria

- `render({ xml: { name: "David" } })` renders the Hash through the ported
  `Hash#to_xml`, as Rails does; a ruby-compat `Hash` receiver does too.
- A receiver with its own `toXml` is still called first; a receiver that does
  not answer `to_xml` in Ruby (a String, an Integer) is still returned as is.
- A test in `packages/actionpack/test/action-controller/controller/render-xml.trails.test.ts`
  pins the plain-object arm beside the existing Array cases.
