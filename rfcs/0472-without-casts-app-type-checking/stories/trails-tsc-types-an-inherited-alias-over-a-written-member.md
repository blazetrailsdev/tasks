---
title: "trails-tsc types an inherited alias by its target where a superclass writes the member"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12222
claim: "2027-01-02T15:52:14Z"
assignee: "rfc-0472-finish-in-one-pr"
blocked-by: null
closed-reason: null
---

## Context

trails-tsc leaves out an inherited alias when any superclass writes a member of the alias's name (`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:304-307`), a setter included. The alias then keeps the type it had in the superclass.

With `set b(v: string)` in `W`, `attribute("a", "integer")` and `aliasAttribute("b", "a")` in `M extends W`, and `attribute("a", "string")` in `K extends M`, `new K().b` is `number` while `new K().a` is `string`.

In Rails `b` reads `a`. `alias_attribute_method_definition` defines every alias method with `override: true` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods.rb:87-96`), so a method that a superclass writes does not stop it.

The converged shape types an inherited alias by its target's type in `K`, whether or not a superclass writes the alias's reader or writer. Check the same rule for a class's own `aliasAttribute` over a written member, where `emit` keeps the written half.

Found in the review of trails#12211.

## Acceptance criteria

- `new K().b` is `string` in the case above.
- An alias over a superclass's written getter has the type of the alias's target, as at runtime in trails. Confirm the runtime first, and converge it if it differs from Rails.
- A compile test covers both.
