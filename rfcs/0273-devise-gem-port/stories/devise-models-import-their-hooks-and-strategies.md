---
title: "devise-models-import-their-hooks-and-strategies"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps:
  - devise-strategies-and-hooks
deps-rfc: []
est-loc: null
priority: null
pr: trails#11287
claim: "2026-12-09T04:50:22Z"
assignee: "devise-model-module-initialize-bodies"
blocked-by: null
closed-reason: null
---

## Context

Each `Devise::Models` file requires the Warden hooks and strategies that go
with it:

- `vendor/devise/v5.0.4/lib/devise/models/authenticatable.rb:3-4`
  (`devise/hooks/activatable`, `devise/hooks/csrf_cleaner`)
- `vendor/devise/v5.0.4/lib/devise/models/database_authenticatable.rb:3`
  (`devise/strategies/database_authenticatable`)
- `vendor/devise/v5.0.4/lib/devise/models/rememberable.rb:3-5`
  (`devise/strategies/rememberable`, `devise/hooks/rememberable`,
  `devise/hooks/forgetable`)
- `vendor/devise/v5.0.4/lib/devise/models/lockable.rb:3`
  (`devise/hooks/lockable`)
- `vendor/devise/v5.0.4/lib/devise/models/timeoutable.rb:3`
  (`devise/hooks/timeoutable`)
- `vendor/devise/v5.0.4/lib/devise/models/trackable.rb:3`
  (`devise/hooks/trackable`)
- `vendor/devise/v5.0.4/lib/devise/models/omniauthable.rb:3`
  (`devise/omniauth`)

The ports under `packages/devise/lib/models/` landed before the hooks and
strategies (story `devise-strategies-and-hooks`) and `devise/omniauth` (story
`devise-omniauth`), so none of those imports exists: including a model module
today registers no Warden hook or strategy.

## Acceptance criteria

- Each model file imports the hook and strategy modules its Ruby file
  requires, in the Ruby order, once those modules exist.
- A test shows that loading `models/timeoutable.ts` alone registers the
  timeoutable `after_set_user` hook on `Warden::Manager`.
