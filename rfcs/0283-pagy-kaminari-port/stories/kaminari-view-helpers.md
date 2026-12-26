---
title: "Port Kaminari's paginator, tags, helper methods and partials"
status: in-progress
updated: 2026-12-26
rfc: "0283-pagy-kaminari-port"
cluster: km-views
packages: ["kaminari", "actionview", "actionpack"]
deps: ["kaminari-models"]
deps-rfc: []
est-loc: 750
priority: null
pr: trails#11870
claim: "2026-12-26T00:26:16Z"
assignee: "kaminari-view-helpers"
blocked-by: null
closed-reason: null
---

## Context

RFC §2. `helpers/{tags,paginator,helper_methods}.rb`, `kaminari-actionview/**`, and the `app/views/kaminari/*.html.erb` partials ported to `.tse` (Haml/Slim partials are PERMANENT, §5), and `kaminari-core/config/locales/kaminari.yml` with the engine initializer that appends it to `I18n.load_path`.

## Acceptance criteria

- `helpers/tags_test.rb` (27), `paginator_tags_test.rb` (2), `helpers_test.rb` (6) pass.
- An app partial at `app/views/kaminari/_page.html.tse` overrides the gem's.
- `page_entries_info` renders the `helpers.page_entries_info.*` strings from `kaminari.yml`, and an app locale overrides them.
