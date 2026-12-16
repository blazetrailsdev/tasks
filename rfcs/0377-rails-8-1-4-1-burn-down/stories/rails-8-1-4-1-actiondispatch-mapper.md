---
title: "Burn down actiondispatch (routing/mapper.rb) from rails v8.0.5.2 to v8.1.4.1"
status: in-progress
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: burn-down
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 900
priority: null
pr: trails#11489
claim: "2026-12-16T00:01:09Z"
assignee: "cookie-store-overflow-size-includes-marshal-trails-object-marker"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-actiondispatch-journey`, which burned down the journey files, `routing/inspector.rb`, `routing/redirection.rb` and `routing/route_set.rb` to v8.1.4.1. `routing/mapper.rb` is left: Rails 8.1 converted the Mapper's option hashes to keyword arguments with a deprecated-hash arm.

```sh
git diff --no-index vendor/rails/v8.0.5.2/actionpack/lib/action_dispatch/routing/mapper.rb vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/mapper.rb
```

TS: `packages/actionpack/lib/action-dispatch/routing/mapper.ts`. `make_route` already passes `via:` (done in the journey PR).

- `Mapping.build` / `#initialize` take `internal` (`mapper.rb:90-140`).
- `mount` (`mapper.rb:605-648`), `get`/`post`/`patch`/`put`/`delete`/`options`/`connect` (`mapper.rb:735-902`), `match` (`mapper.rb:1836-1886`), `scope` (`:989`), `namespace` (`:1097`), `resource`/`resources` (`:1490`, `:1663`), `apply_common_behavior_for` (`:1928`), `map_match` (`:2131-2163`): keyword-argument signatures, `as: DEFAULT` sentinel, `assign_deprecated_option` / `assign_deprecated_options` (`:667-684`), `map_method` removed, more than one path raises `ArgumentError "Wrong number of arguments (expect 1, got N)"`.
- `Resource#initialize` / `invalid_only_except_options` take `only:` / `except:` (`:1319-1414`).
- `name_for_action`, `prefix_name_for_action`, `shallow_scope`, `nested`, `with_default_scope` follow the `DEFAULT` sentinel.

Bump-ledger rows: the 30 `routing/mapper.rb` rows in `vendor/rails/bump-ledger/pairs/actiondispatch.json`, and the three `dispatch/routing_test.rb` changed rows in `rails.tests.json`.

## Acceptance criteria

- [ ] `routing/mapper.rb` re-verified against v8.1.4.1, then `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin routing/mapper.rb --package actiondispatch`.
- [ ] No ledger row for `routing/mapper.rb` remains.
- [ ] Changed tests match: `match shorthand with multiple paths inside namespace`, `match with many paths containing a slash` (both assert `ArgumentError`), `resource merges options from scope`; removed `resource merges options from scope hash` deleted.
- [ ] Added tests ported or recorded: `MapperTest > deprecated hash`, `deprecated hash honors format false`; `TestRoutingMapper > scope with deprecated except hash option`, `namespace with deprecated path/shallow path/shallow prefix hash option`.
