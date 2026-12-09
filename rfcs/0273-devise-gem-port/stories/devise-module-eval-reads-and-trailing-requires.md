---
title: "devise-module-eval-reads-and-trailing-requires"
status: done
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps:
  - devise-controllers-helpers
  - devise-controllers-url-helpers-and-store-location
  - devise-railtie-and-warden-mount
deps-rfc: []
est-loc: null
priority: null
pr: trails#11304
claim: "2026-12-09T19:52:51Z"
assignee: "devise-module-eval-reads-and-trailing-requires"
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

Both module-eval reads are read while `devise.ts`'s body runs, so the files
they name must import `./namespaces.js`, not `./devise.js` (CLAUDE.md,
"Call-time constant resolution").

## Acceptance criteria

- `devise.ts` assigns `Devise.responder` and adds `Devise.Controllers.Helpers`
  to `Devise.helpers` at the positions `devise.rb:229` and `:292` hold them,
  importing the two modules.
- `models.ts` and the package entry import the two required files
  (`devise/models/authenticatable`, `devise/rails`) once each exists.
- A plain-node import of the built `dist/devise.js`, `dist/mapping.js` and
  `dist/index.js` as entry modules raises no TDZ error.
