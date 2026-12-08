---
title: "devise-module-eval-reads-and-trailing-requires"
status: draft
updated: 2026-12-08
rfc: "0273-devise-gem-port"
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

`packages/devise/lib/devise.ts` ports `vendor/devise/v5.0.4/lib/devise.rb`, but
five lines of the Ruby file name code that was not ported when it landed, so
they are absent from the port rather than written against an empty seat:

- `devise.rb:229`: `@@responder = Devise::Controllers::Responder`. The port
  defines the `responder` accessor (`mattrAccessor.call(Devise, "responder")`)
  and never assigns it.
- `devise.rb:292`: `@@helpers << Devise::Controllers::Helpers`. `Devise.helpers`
  is an empty `Set`, so `Devise.addMapping` defines no helpers.
- `devise.rb:529-533`: `require 'warden'`, `'devise/mapping'`,
  `'devise/models'`, `'devise/modules'`, `'devise/rails'`. `devise.ts` imports
  `mapping.js` and `models.js`; `modules.ts` is imported by `index.ts` after
  `devise.js` (it calls `Devise.addModule` while its module body runs, so it
  cannot be an import of `devise.ts`); `devise/rails` is not imported.
- `vendor/devise/v5.0.4/lib/devise/models.rb:122`:
  `require 'devise/models/authenticatable'` has no import in `models.ts`.
- `vendor/devise/v5.0.4/lib/devise/orm/active_record.rb:3`:
  `require 'orm_adapter/adapters/active_record'` has no import in
  `packages/devise/lib/orm/active-record.ts`.

Both module-eval reads are read while `devise.ts`'s body runs, so the files
they name must import `./namespaces.js`, not `./devise.js` (CLAUDE.md,
"Call-time constant resolution").

## Acceptance criteria

- `devise.ts` assigns `Devise.responder` and adds `Devise.Controllers.Helpers`
  to `Devise.helpers` at the positions `devise.rb:229` and `:292` hold them,
  importing the two modules.
- `models.ts`, `orm/active-record.ts` and the package entry import the three
  required files once each exists.
- A plain-node import of the built `dist/devise.js`, `dist/mapping.js` and
  `dist/index.js` as entry modules raises no TDZ error.
