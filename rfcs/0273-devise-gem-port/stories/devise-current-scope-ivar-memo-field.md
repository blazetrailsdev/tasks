---
title: "devise: current_<scope> memo lives at the field rbObjIvarSet maps @current_<scope> to"
status: done
updated: 2026-12-12
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11368
claim: "2026-12-12T00:30:04Z"
assignee: "devise-controllers-helpers-and-url-helpers-tests"
blocked-by: null
closed-reason: null
---

## Context

Devise's controller helpers memoize `@current_#{mapping}` (`vendor/devise/.../lib/devise/controllers/helpers.rb` `define_helpers`: `@current_#{mapping} ||= warden.authenticate(scope: :#{mapping})`), and `Devise::Test::ControllerHelpers#sign_out` clears it with `instance_variable_set(:"@current_#{scope}", nil)` (`lib/devise/test/controller_helpers.rb`). trails memoizes under `_currentUser` (`packages/devise/lib/controllers/helpers.ts:182, 298`), while `rbObjIvarSet`'s field for `@current_user` is `currentUser`, so `sign_out` in `packages/devise/lib/test/controller-helpers.ts` writes `_currentUser` by hand instead of calling `rbObjIvarSet`.

## Acceptance criteria

- The helpers' memo field is the one `rbObjIvarSet(this, "@current_user", …)` maps to (or the generated helper registers its ivar so the mapping agrees).
- `sign_out` calls `rbObjIvarSet(@controller, "@current_#{scope}", null)` as Rails does; the hand-written field name is gone.
- devise test-helpers tests still pass.
