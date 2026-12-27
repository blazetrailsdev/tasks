---
title: "pagy-helper-reads-treat-false-as-set"
status: in-progress
updated: 2026-12-27
rfc: "0283-pagy-kaminari-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11920
claim: "2026-12-27T03:39:25Z"
assignee: "pagy-helper-reads-treat-false-as-set"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#11902. Ruby reads these arguments and options by truthiness, so `false` counts as unset. The helper ports test only for `null`, so `false` counts as set. `pagy-option-reads-treat-false-as-set` covers the same class in `deprecated.ts` and `classes/request.ts` only. Ruby paths are under `vendor/pagy/43.8.9/gem/lib/pagy/toolbox/helpers/`, trails paths under `packages/pagy/lib/toolbox/helpers/`.

Attributes, where `false` renders `id="false"`, `class="false"` or `aria-label="false"`:

- `support/a_lambda.rb:35` (`if classes`, `if aria_label`) is `support/a-lambda.ts:71-72`. `a_lambda.rb:24` (`classes ? ... : 'empty-page'`) is `a-lambda.ts:55`.
- `if id`: `support/wrap_series_nav.rb:13` is `support/wrap-series-nav.ts:15`, `support/wrap_series_nav_js.rb:31` is `support/wrap-series-nav-js.ts:58`, `support/wrap_input_nav_js.rb:11` is `support/wrap-input-nav-js.ts:19`, `info_tag.rb:27` is `info-tag.ts:30`, `limit_tag_js.rb:15` is `limit-tag-js.ts:22`.

`||` defaults ported as `??`:

- `info_tag.rb:21` and `limit_tag_js.rb:19` (`item_name || I18n.translate(...)`) are `info-tag.ts:24` and `limit-tag-js.ts:29`.
- `support/series.rb:9` (`@options[:slots] || SERIES_SLOTS`) is `support/series.ts:11`.
- `support/wrap_series_nav_js.rb:13` (`@options[:slots] || SERIES_SLOTS`, `@options[:steps] || { 0 => slots }`) is `support/wrap-series-nav-js.ts:15,17`.
- `data_hash.rb:8` (`@options[:data_keys] || DEFAULT_DATA_KEYS`) is `data-hash.ts:35`.
- `headers_hash.rb:13` (`@options[:headers_map] || DEFAULT_HEADERS_MAP`) is `headers-hash.ts:13`.

Other truthiness tests:

- `support/a_lambda.rb:22` (`calendar? && (counts = @options[:counts])`) is `support/a-lambda.ts:53`.
- `style && style.to_s != 'pagy'` (`series_nav.rb:8`, `series_nav_js.rb:8`, `input_nav_js.rb:8`) and `a || a_lambda(**)` (`anchor_tags.rb:17`): with `false`, the TS bodies (`series-nav.ts:11`, `series-nav-js.ts:10`, `input-nav-js.ts:10`, `anchor-tags.ts:22`) take it for the options hash and drop the real options.

## Acceptance criteria

- Each read above treats both `null` and `false` as unset, in Ruby's branch order, and still treats `0` and `""` as set.
- `id: false`, `classes: false` and `ariaLabel: false` render no attribute from `aLambda`, the nav wrappers, `infoTag` and `limitTagJs`; `""` still renders one.
- `false` for `itemName`, `slots`, `steps`, `dataKeys` and `headersMap` gives the default.
- `false` for `style` or `a` keeps the options passed after it.
- A pagy test covers each and fails before the change.
