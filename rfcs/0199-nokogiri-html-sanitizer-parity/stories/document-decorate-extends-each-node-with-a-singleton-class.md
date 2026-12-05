---
title: "document-decorate-extends-each-node-with-a-singleton-class"
status: closed
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: 9
pr: null
claim: "2026-12-05T04:36:44Z"
assignee: "html4-sanitizer-serializes-nbsp-as-entity"
blocked-by: null
closed-reason: "PERMANENT: operator ruled the direct-define perf arm permanent (2026-12-04): extend() per decorated node measured 1.9x per sanitize (2.2 vs 4.1 ms) from extendObject's per-receiver registries; receipts are @perf 1.9x/1.8x — PERMANENT since trails#11139."
---

## Context

`Nokogiri::XML::Document#decorate` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/document.rb:410-418`) is
`list.each { |moodule| node.extend(moodule) }`. The port
(`packages/nokogiri/lib/xml/document.ts`, `decorate`, shared with `HTML5::Document`) defines each
module member directly on the node instead of calling ruby-compat's `extend()`, under
`@perf 9x — CONVERGEABLE document-decorate-extends-each-node-with-a-singleton-class`.

Measured in trails#11006 with a plain-node benchmark over the built `dist` (not vitest):
`HTML5::SafeListSanitizer#sanitize` on a ~3 KB fragment took 2.4 ms on main, 22.6 ms once
Loofah's `DocumentDecorator` (`vendor/loofah/v2.25.3/lib/loofah/concerns.rb:125-131`) decorated
every node and node set through `extend()`, and 2.6 ms with the direct definition. The CPU
profile put the cost in `rbObjSingletonClass` (`packages/ruby-compat/lib/object.ts`): `extend()`
creates a per-object subclass and re-points the object's prototype, once per node wrapper and
once per `NodeSet`.

What the direct definition does not give: the module is not recorded on the node, so
`isModuleIncluded` / `singleton_class.include?` on a decorated node answers false.

Two more things `extend()` does that the direct definition does not, to restore with the
convergence: it skips a member whose name starts with a capital (a constant), and it runs the
module's `extended` hook. `decorate` copies every `Object.entries(mod)` member and fires no hook.
`ScrubBehavior::Node` and `ScrubBehavior::NodeSet`, the only decorators today, have neither.

## Acceptance criteria

- `decorate` calls `extend(node, mod)` as `document.rb:416` does, and the `@perf` tag is deleted.
- The same plain-node benchmark stays within noise of main (about 2.5 ms per sanitize on the
  fragment above), which needs `extend()` on a plain-object module to stop paying for a
  singleton class per receiver, or a ratified ruling that the perf arm is permanent.
