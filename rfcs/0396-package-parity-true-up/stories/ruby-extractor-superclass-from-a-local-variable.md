---
title: "Ruby extractor resolves a superclass held in a local variable"
status: in-progress
updated: 2026-12-23
rfc: "0396-package-parity-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11732
claim: "2026-12-23T00:24:39Z"
assignee: "concurrent-migration-error-default-message"
blocked-by: null
closed-reason: null
---

## Context

`parity:api` reports inheritance 11/12 for `devise-invitable` (trails#11727). The missing edge is `DeviseInvitable::Invitation < ActiveRecord::Base`, which the port has (`packages/devise-invitable/lib/invitation.ts`, `export class Invitation extends Base`).

Upstream names the superclass through a local variable (`vendor/devise_invitable/v3.1.0/lib/devise_invitable/invitation.rb:4-11`):

    invitation_base =
      if defined?(ActiveRecord::Base)
        ActiveRecord::Base
      else
        Object
      end

    class Invitation < invitation_base

`process_class` (`packages/parity/lib/api-compare/extract-ruby-api.rb:865`) reads a superclass from a constant, a `DelegateClass` call, an `:aref`, and a parenthesised `? :` whose first arm is `Object`. A local variable reaches `qualified_const_name` and is not resolved to the constant it holds, so the edge scores as a mismatch.

## Acceptance criteria

- [ ] A superclass that is a local variable assigned in the same body resolves to the constant assigned to it. For an `if defined?(X)` / `else` assignment, the `defined?` arm is used when trails ports `X`.
- [ ] A local whose value is not a constant still records no superclass, instead of a wrong one.
- [ ] An extractor test covers both cases.
- [ ] `devise-invitable` reports inheritance 12/12, and no other package's inheritance count drops.
