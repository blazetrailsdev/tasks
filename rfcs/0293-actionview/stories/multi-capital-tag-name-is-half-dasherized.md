---
title: "multi-capital-tag-name-is-half-dasherized"
status: in-progress
updated: 2026-12-29
rfc: "0293-actionview"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trails#11999
claim: "2026-12-29T13:11:19Z"
assignee: "multi-capital-tag-name-is-half-dasherized"
blocked-by: null
closed-reason: null
---

## Context

`tag().myXButton("c")` renders `<my-xButton>c</my-xButton>`. `tag().my_x_button("c")` gives `<my-x-button>`, which is what Rails does: `name = called.name.dasherize` in `method_missing` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/tag_helper.rb:334`).

`methodMissing` (`packages/actionview/lib/helpers/tag-helper.ts:777`) spells the camelCase name back with `called.replace(/(?<=[a-z0-9])[A-Z]/g, ...)`. The lookbehind tests the original string, so a capital that follows another capital (the `B` after `X`) is skipped. `prefixTagOption` in the same file converts every capital. Found in review of trails#11999, which introduced the camelCase rule stated in `packages/actionview/CLAUDE.md`.

## Acceptance criteria

- [ ] `methodMissing` converts every capital except a leading one, so `tag().myXButton("c")` is `<my-x-button>c</my-x-button>`, the output of Rails' `tag.my_x_button("c")`.
- [ ] The names in `SVG_CAMELCASE_ELEMENTS` and a name with a leading capital render as they do now.
- [ ] `myXButton` is added to the test "names a multi-word element in kebab-case, and an SVG one as SVG does" (`packages/actionview/test/template/tag-helper.trails.test.ts:72`), and fails without the fix.
