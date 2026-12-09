---
title: "devise: routes and controller helpers call typed members without double casts"
status: done
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11304
claim: "2026-12-09T19:52:51Z"
assignee: "devise-module-eval-reads-and-trailing-requires"
blocked-by: null
closed-reason: null
---

## Context

The files ported in trails#11292 reach untyped members through twelve
`as unknown as` casts, where Ruby calls the member directly:

- `packages/devise/lib/trails/routes.ts`: `mapping.omniauthable?`
  (`vendor/devise/v5.0.4/lib/devise/rails/routes.rb:79`), a predicate
  `Devise::Mapping.add_module` generates
  (`vendor/devise/v5.0.4/lib/devise/mapping.rb`), read as
  `(mapping as unknown as { isOmniauthable(): boolean })`;
  `mapping.to.unlock_strategy_enabled?(:email)` (`routes.rb:432`) and
  `mapping.to.omniauth_providers` (`routes.rb:476`), read through a cast of
  `mapping.to`; `::OmniAuth.config` (`routes.rb:479`, `:497-505`), read through
  a cast of `TopLevel`; `@scope[key] = value` (`routes.rb:466-467`, `:509`).
- `packages/devise/lib/controllers/helpers.ts`: `@current_#{mapping}`
  (`vendor/devise/v5.0.4/lib/devise/controllers/helpers.rb:122`, `:271`) and
  `root_path` on the host (`helpers.rb:197-203`, `:218`).

## Acceptance criteria

- `Mapping` declares the predicates `add_module` generates (an interface the
  generator's names merge into), `Mapping#to` is typed as the model class with
  `Lockable` / `Omniauthable` class methods, and `TopLevel.OmniAuth` is declared
  where the OmniAuth seat is (story `devise-omniauth`), so the call sites in
  `routes.ts` are plain member calls.
- The casts in `controllers/helpers.ts` are replaced by typed host members.
- `blazetrails/no-double-cast` reports nothing in the two files.
