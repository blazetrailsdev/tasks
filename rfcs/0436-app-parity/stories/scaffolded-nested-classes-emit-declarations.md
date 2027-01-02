---
title: "scaffolded-nested-classes-emit-declarations"
status: draft
updated: 2027-01-02
rfc: "0436-app-parity"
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

`packages/app-parity/lib/scaffold.ts:464` writes a nested Ruby class as an anonymous
class expression: `static Scope = class extends ApplicationPolicy.Scope { … }`. Where
the class, or one it descends from, has a `protected` or `private` member, TypeScript
cannot emit a declaration for it, so the app does not build with `"declaration": true`:
`error TS4094: Property 'scope' of exported anonymous class type may not be private or protected.`
Pundit's generated `ApplicationPolicy.Scope` has two such members, `user` and `scope`
(`packages/pundit/lib/generators/pundit/install/templates/application_policy.ts.tt`), as Ruby's
private `attr_reader :user, :scope` does
(`vendor/pundit/v2.5.2/lib/generators/pundit/install/templates/application_policy.rb.tt:39-51`).

`pundit-policy-templates-emit-declarations` made pundit's own templates declare `class Scope`
and assign it with `static Scope = Scope`. This scaffold output is the one that remained when
that story checked whether `"declaration": true` could return to
`packages/trailties/lib/generators/trails/app/templates/tsconfig.json.tt`, so the option is still left out there.

Two cases the change has to handle: a nested class whose superclass is another nested class of
the same owner (`class A; class X; end; class Y < X; end; end`), which cannot move above its owner
while it reads `A.X`, and two owners in one file that each nest a class of the same name, or a
file that imports one of that name (`packages/app-parity/test/scaffold.test.ts:970`, `new-policy.ts`).

## Acceptance criteria

- [ ] A scaffolded app whose policies extend pundit's generated `ApplicationPolicy.Scope` builds with `"declaration": true`.
- [ ] `trails-parity` still matches the nested class in the new shape, and `rbModName` answers its Ruby path.
- [ ] `packages/app-parity/README.md` and `packages/pundit/README.md` show the shape the scaffold writes.
- [ ] `"declaration": true` is restored in the generated app's `tsconfig.json.tt`, and `scripts/generated-app-smoke.sh` passes.
