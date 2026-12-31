---
title: "scaffold imports every constant that trails or a ported gem has"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: scaffold
packages: [app-parity, scripts]
deps: [app-parity-fixture-with-large-app-idioms]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#12129
claim: "2026-12-31T17:29:51Z"
assignee: "app-parity-reads-calls-on-block-parameters-and-self"
blocked-by: null
closed-reason: null
---

## Context

`scaffold` finds the trails counterpart of a superclass or module in `EXTERNAL`
(`packages/app-parity/lib/scaffold.ts:90`), a hand list with nine Rails classes and the
error classes. Any other constant is declared as `any`:

```ts
// TODO app/validators/isbn_validator.rb:1: ActiveModel::EachValidator has no known port
declare const EachValidator: any;

export class IsbnValidator extends EachValidator {
```

trails has `EachValidator` (`packages/activemodel/lib/validator.ts:29`). The comment is
wrong, and the class throws when it is loaded. The same happens to
`ActiveSupport::LogSubscriber`, `ActiveModel::Serialization`, `ActiveRecord::Type::Value`,
`Rails::Engine`, `Pundit::Authorization`, `Devise::SessionsController`, and to
`Discard::Model` and `AASM`, whose gems the same run lists as `ported`.

## Acceptance criteria

- [ ] A table from Ruby constant to export and module is generated for the Rails packages
      and the gems of `gem-registry.json`, from their Ruby and TypeScript sources, and
      ships with the package. `EXTERNAL` keeps only what cannot be generated.
- [ ] An entry is written only for a name that the package's `exports` reach. A test
      imports each module and checks the name.
- [ ] The constants named above are imported. An `include` of a gem's module gets the
      import that adds its macros to the types, as `AUGMENTED` does for Active Storage.
- [ ] `has no known port` is printed only for a constant with no entry. When its gem is in
      the registry, the comment says that the constant is not exported.
- [ ] A CI check fails when the table is out of date.
- [ ] `ActiveModel::Model` in a concern is left to
      `scaffold-includes-active-model-as-any-concern` (RFC 0394), which edits the same
      branch: whichever lands second rebases on the other.
