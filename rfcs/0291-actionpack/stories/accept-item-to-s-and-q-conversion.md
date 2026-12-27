---
title: "Mime AcceptItem converts q as Rails does and has to_s"
status: draft
updated: 2026-12-27
rfc: "0291-actionpack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found while checking an owner that the per-owner status in trails#11924 reports as unported.

Rails, `vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/http/mime_type.rb:90-107`:

- `AcceptItem` has `alias :to_s :name`.
- `initialize` runs `q ||= 0.0 if @name == "*/*"`, then `@q = ((q || 1.0).to_f * 100).to_i`. `"abc".to_f` is `0.0`.
- `Mime::Type.parse` gets `q` from `header.split(PARAMETER_SEPARATOR_REGEXP)` (`:210`), which drops a trailing empty field, so `;q=` gives a nil `q`.

`packages/actionpack/lib/action-dispatch/http/mime-type.ts:69-94`:

- `AcceptItem` has no `toString`, so `String(new AcceptItem(0, "text/html"))` is `[object Object]`.
- The constructor turns a `NaN` from `parseFloat` into `1.0`, so a non-numeric `q` has the highest priority where Rails gives it the lowest.
- `MimeType.parse` passes `""` for `;q=`, which also becomes `1.0`, even for `*/*`.

Observed, Rails 8.1.4.1 against trails:

| `Accept`                                  | Rails                           | trails                          |
| ----------------------------------------- | ------------------------------- | ------------------------------- |
| `text/html;q=abc, application/json;q=0.5` | `application/json`, `text/html` | `text/html`, `application/json` |
| `*/*;q=, application/json;q=0.5`          | `application/json`, `*/*`       | `*/*`, `application/json`       |

## Acceptance criteria

- [ ] `AcceptItem` has `toString()` returning `name`.
- [ ] The constructor converts `q` as Rails does: nil is `0.0` for `*/*` and `1.0` otherwise, and any String goes through Ruby's `to_f`.
- [ ] `MimeType.parse` gives a nil `q` for an empty `;q=`.
- [ ] Tests that fail on the old code cover both headers in the table and `toString`.
