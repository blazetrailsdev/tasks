---
title: "scaffold writes an override of an inherited property as a property"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: scaffold
packages: [app-parity]
deps: [scaffold-imports-every-constant-trails-ports, app-parity-fixture-with-large-app-idioms]
deps-rfc: []
est-loc: 70
priority: null
pr: trails#12139
claim: "2026-12-31T23:51:40Z"
assignee: "app-parity-matches-range-and-byte-defaults"
blocked-by: null
closed-reason: null
---

## Context

`class MissingPage < StandardError; def message = "no page"; end` is scaffolded with a
method `message()`. In trails `message` is a property of `StandardError`, so the file does
not compile (TS2416, TS2425). A controller action called `status` has the same problem,
since the controller has an accessor of that name.

## Acceptance criteria

- [ ] A method that overrides a property or accessor of a class trails ports is written as
      a getter, or a getter and setter when Ruby defines both.
- [ ] This is read from the shipped types of the superclass, through the app's own classes
      in between.
- [ ] A controller action that shares its name with an inherited accessor stays a method,
      since the router calls it, and gets a `// @ts-expect-error` line that names the
      accessor. Ruby overrides the reader there too.
- [ ] `missing` and `matched` do not change: a getter already counts for a Ruby method.
- [ ] The scaffold of the error class above type-checks.
