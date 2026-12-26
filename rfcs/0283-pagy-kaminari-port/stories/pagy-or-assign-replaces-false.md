---
title: "pagy paginators: options ||= replaces a stored false"
status: in-progress
updated: 2026-12-26
rfc: "0283-pagy-kaminari-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11892
claim: "2026-12-26T17:38:36Z"
assignee: "pagy-or-assign-replaces-false"
blocked-by: null
closed-reason: null
---

## Context

trails#11300 ported Ruby's `options[:x] ||= value` in pagy's paginators as `options.x ??= value`. That keeps a stored `0` and `""`, as Ruby does, but it also keeps a stored `false`, which Ruby's `||=` replaces. So `count: false` skips the count query, and `page: false` / `request: false` skip resolution, where Ruby recounts and re-resolves.

Ruby sites (`vendor/pagy/43.8.9/gem/lib/pagy/`) and their trails ports (`packages/pagy/lib/`):

- `toolbox/paginators/offset.rb:10,12` → `toolbox/paginators/offset.ts:9,11` (`page`, `count`)
- `toolbox/paginators/countish.rb:10,34` → `toolbox/paginators/countish.ts:13,52` (`page`, `count`)
- `toolbox/paginators/countless.rb:8` → `toolbox/paginators/countless.ts:11` (`page`)
- `toolbox/paginators/keyset.rb:8` → `toolbox/paginators/keyset.ts:8` (`page`)
- `toolbox/paginators/method.rb:33` → `toolbox/paginators/method.ts:50` (`request`)
- `toolbox/paginators/calendar.rb` (`config[:offset] ||= {}`) → `toolbox/paginators/calendar.ts:36`
- `toolbox/helpers/support/a_lambda.rb` (`options[:format] ||= @options[:format]`) → `toolbox/helpers/support/a-lambda.ts:28`

## Converged shape

Each site replaces both `null` and `false`, as Ruby's `||=` does: `if (options.count == null || options.count === false) options.count = await Countable.getCount(collection, options);`, or a shared ruby-compat or-assign helper if one exists.

## Acceptance criteria

- Every site above replaces a stored `false` and keeps a stored `0` and `""`.
- A pagy test passes `count: false` to the offset paginator and asserts that the count query runs. It fails before the change.
