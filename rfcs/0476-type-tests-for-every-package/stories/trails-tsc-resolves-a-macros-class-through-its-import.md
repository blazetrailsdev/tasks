---
title: "trails-tsc resolves a class passed to a macro through its import"
status: in-progress
updated: 2027-01-01
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12167
claim: "2027-01-01T15:26:10Z"
assignee: "trails-tsc-resolves-a-macros-class-through-its-import"
blocked-by: null
closed-reason: null
---

## Context

`machine.auditTrail({ class: X })` passes a model class as a value. `trails-tsc` reads only the identifier's text, so it looks the model up by its bare name and not by what the file binds that name to:

- `readPartialArgument` (`packages/activerecord-cli/lib/type-virtualization/model-macros.ts:232`) turns an identifier into `{ [CONSTANT]: node.text }`. The file it is imported from is lost, and a default or renamed import is refused.
- `macroReflectionsOf` (`packages/activerecord-cli/lib/tsc-wrapper/ar-models-plugin.ts:71`) filters `modelRegistry` by that name. For a call in a concern's `included` hook it returns nothing when two models share the name.
- `ofConstant` in `associationTargetsOf` (same file, line 186) also needs exactly one model of that name, so a `hasMany` that goes `through` the association has no target when there are two.

The gem receives the class itself and takes its full constant path: `class_name: transition_class.to_s` (`vendor/state-machines-audit-trail/v4.1.0/lib/state_machines/audit_trail/backend/active_record.rb:31`), from `options[:class]` (`transition_auditing.rb:48` in the same gem). Two models that share a last segment never collide there.

PR trails#12153 documents these limits instead of removing them, in `packages/activerecord-cli/README.md` ("When two models share the class's name…") and `packages/state-machines-audit-trail/README.md` ("## Types"). `trails-tsc-model-registry-by-class-identity` (#12034) settled the same question for associations written by hand, not for a class passed to a macro.

## Converged shape

Resolve the identifier through the file's own declaration or import to one model (`classKey(file, exportName)`), and carry that key with the association in place of `inScope` and a bare name. The association's `className` is then that model's constant path, as `transition_class.to_s` is.

## Acceptance criteria

- With two models that share a class name, `class:` types the association with the one the file imports, both in a model and in a concern's `included` hook.
- A `hasMany` that goes `through` that association is typed right with no `className` and no `source`, also from a subclass of the model that calls the macro.
- A default import and a renamed import of a model are typed as a named import is.
- A class that is not a model still adds nothing.
- The limits above are deleted from both READMEs.
