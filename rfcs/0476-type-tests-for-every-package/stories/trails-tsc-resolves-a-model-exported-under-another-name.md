---
title: "trails-tsc-resolves-a-model-exported-under-another-name"
status: in-progress
updated: 2027-01-01
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12175
claim: "2027-01-01T18:01:14Z"
assignee: "omit-then-keeps-the-members-of-an-association-proxy"
blocked-by: null
closed-reason: null
---

## Context

A model that its file exports only under another name is not a model to `trails-tsc`:

```ts
class Inner extends Base {}
export { Inner as Audit };
```

`modelRegistry` takes a class only when its file exports it by its own name or as the default
(`packages/activerecord-cli/lib/type-virtualization/import-extends-walker.ts:299`,
`packages/activerecord-cli/lib/type-virtualization/transitive-extends-walker.ts:199`). So
`auditTrail({ class: Audit })` of an imported `Audit` adds no association, although `classOf`
(`packages/activerecord-cli/lib/type-virtualization/module-links.ts`) finds the class. The READMEs of
`activerecord-cli` and `state-machines-audit-trail` name this limit since trails#12167.

In Ruby the class is the value of the argument, whatever constant names it: `has_many` gets it from
`transition_class` in
`state_machines/audit_trail/transition_auditing.rb:48` and `backend/active_record.rb:31`.

## Acceptance criteria

- A macro's `class:` that imports a model exported as `export { Inner as Audit }` types the
  association with `import("./audit.js").Audit`, in `trails-tsc` and in the editor.
- A `through` association over it is typed right with no `className` or `source`.
- The limit is deleted from both READMEs.
- Cases in `packages/activerecord-cli/test/type-virtualization/model-macros.trails.test.ts`.
