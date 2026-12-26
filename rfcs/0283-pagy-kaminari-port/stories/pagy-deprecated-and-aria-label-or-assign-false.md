---
title: "pagy-deprecated-and-aria-label-or-assign-false"
status: done
updated: 2026-12-26
rfc: "0283-pagy-kaminari-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11902
claim: "2026-12-26T20:59:18Z"
assignee: "pagy-deprecated-and-aria-label-or-assign-false"
blocked-by: null
closed-reason: null
---

## Context

trails#11892 made pagy's paginators replace a stored `false` where Ruby writes `||=`. Two more sites in `packages/pagy/lib/` still use `??=`, which keeps a stored `false`:

- `vendor/pagy/43.8.9/gem/lib/pagy/deprecated.rb:9` (`options[:client_limit] ||= options[:max_limit] || options[:client_max_limit]`) is ported at `packages/pagy/lib/deprecated.ts:17` as `options.clientLimit ??= (options.maxLimit ?? options.clientMaxLimit ?? null)`. Both the assignment and the `||` fallback keep `false`.
- `vendor/pagy/43.8.9/gem/lib/pagy/toolbox/helpers/support/nav_aria_label_attribute.rb:7` (`aria_label ||= I18n.translate(...)`) is ported at `packages/pagy/lib/toolbox/helpers/support/nav-aria-label-attribute.ts:9` as `ariaLabel ??= ...`, so `ariaLabel: false` renders `aria-label="false"`.

## Acceptance criteria

- `clientMaxLimit` replaces a `clientLimit` of `false`, and falls past a `maxLimit` of `false` to `clientMaxLimit`. A stored `0` is kept.
- `navAriaLabelAttribute({ ariaLabel: false })` renders the translated default; `""` is kept.
- A pagy test covers each and fails before the change.
