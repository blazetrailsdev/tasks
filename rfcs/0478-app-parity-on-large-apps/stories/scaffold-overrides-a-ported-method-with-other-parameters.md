---
title: "scaffold-overrides-a-ported-method-with-other-parameters"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12154
claim: "2027-01-01T04:22:13Z"
assignee: "large-app-fixture-links-packages-before-it-scaffolds"
blocked-by: null
closed-reason: null
---

## Context

`scaffold` writes a method that overrides a method of a class trails ports with the Ruby method's own parameters, and does
not check them against the superclass's types. `class MissingPage < StandardError; def detailed_message(highlight: false) = "x"; end`
gives `detailedMessage({ highlight = false }: { highlight?: unknown } = {}): never`, which fails with TS2416: trails declares
`detailedMessage(opt?: { highlight?: boolean | null } | null)`, and `null` is not assignable to the options object.
Ruby does not check override arity. The parameters are written by `parameters` in `packages/app-parity/lib/scaffold.ts`, which
only reads the overridden methods of the app's own classes. `packages/app-parity/lib/inherited-members.ts` already loads the
shipped types of the ported superclass, for overrides of properties.

## Acceptance criteria

- [ ] A scaffolded override of a method of a ported class type-checks, whatever parameters the Ruby method takes.
- [ ] The Ruby parameters stay readable in the stub.
- [ ] A test scaffolds the class above and type-checks it.
