---
title: "generators-gem-group-github-indentation"
status: closed
updated: 2026-12-01
rfc: "0208-predicate-and-underscore-naming"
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
closed-reason: "FALSIFIED: trails has no Gemfile. gem / gemGroup / github write package.json dependencies (packages/trailties/lib/generators/actions.ts), so Rails' Gemfile block writing with @indentation has nothing to write into; the group and repo stacks are how a package.json port carries the block's scope. Ruled by the operator on 2026-12-01."
---

## Context

Rails' `gem_group` and `github` (`vendor/rails/v8.0.5.2/railties/lib/rails/generators/actions.rb:111-140`) write the Gemfile block as they go and nest by `@indentation` (`:494-508`). `gem` keeps no group or repo stack. `packages/trailties/lib/generators/actions.ts` adds invented `_gemGroups` / `_githubRepos` stacks that `gem` reads. They are receipted `@noRailsEquivalent CONVERGEABLE generators-gem-group-github-indentation`.

## Acceptance criteria

- [ ] `gem`, `gemGroup` and `github` mirror Rails' bodies: they write `group …do` / `github …do` blocks and use `indentation` / `withIndentation`.
- [ ] `_gemGroups` and `_githubRepos` are deleted, and the Rails `actions_test.rb` gem tests stay green.
