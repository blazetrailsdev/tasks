---
title: "naming-shape-pairs-ruby-class-variables"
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
closed-reason: "Landed in trails#10962: extract-ruby-api.rb records @@cvars as classIvars, and naming-shape pairs @_ivars and cross-gem ancestry."
---

## Context

`labelNamingShapes` (`scripts/api-compare/naming-shape.ts`) pairs a `_name` with a Ruby `@ivar` only when `extract-ruby-api.rb` records it. It records neither class variables nor ivars set by a module from another gem. So these trailties members are real Ruby names that read as `invented`, and are receipted `CONVERGEABLE naming-shape-pairs-ruby-class-variables`:

- `trailtie/configuration.ts` `_toPrepareBlocks`, `_options`, `_appMiddleware`, `_appGenerators`: `@@to_prepare_blocks`, `@@options`, `@@app_middleware`, `@@app_generators` (`vendor/rails/v8.0.5.2/railties/lib/rails/railtie/configuration.rb:40-107`).
- `trails.ts` `_autoloads`, `_eagerloadedConstants`: `@_autoloads` and `@_eagerloaded_constants` (`activesupport/lib/active_support/dependencies/autoload.rb:37`).
- `generators/base.ts` `_sourcePaths`, `_sourceRoot`, `_destinationStack`, and `generators/actions.ts` `_gemGroups` / `_githubRepos`: Thor's `@source_paths` / `@destination_stack` and the generator ivars.
- `trailtie.ts` `Trailtie._registry`: Rails reads `Railtie.subclasses` (`railtie.rb`). Converge it onto `subclasses`.

## Acceptance criteria

- [ ] `extract-ruby-api.rb` records class variables (`@@x`), and the labeller pairs them like `classIvars`.
- [ ] The receipts above are removed, and each row labels `ivar` or is converged.
- [ ] `pnpm parity:api:naming-shape --list trailties` still reports `invented 0`.
