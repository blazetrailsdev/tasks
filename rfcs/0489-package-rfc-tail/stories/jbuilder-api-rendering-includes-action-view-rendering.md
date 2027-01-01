---
title: "jbuilder-api-rendering-includes-action-view-rendering"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: ["jbuilder"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

jbuilder's Railtie (`vendor/jbuilder/v2.14.1/lib/jbuilder/railtie.rb:13-17`) reopens `ActionController::ApiRendering` with `include ActionView::Rendering`, after `ActionController::API` has already included `ApiRendering`. trails' port (`packages/jbuilder/lib/railtie.ts`) omits the reopen, receipted `@missingRailsCall include — CONVERGEABLE jbuilder-api-rendering-includes-action-view-rendering`. A method defined on a module after it is included has no carrier-free form (CLAUDE.md, "A Ruby module is a JS object or a JS class"). So the reopen needs either an ordering that puts the include first, or an operator ruling widening the includer-list exception, as was done for `FormHelper` and `TextHelper`.

## Acceptance criteria

- `ActionController::API` controllers rendering `.jbuilder` templates get `ActionView::Rendering`, as the Railtie gives them in Rails.
- The `@missingRailsCall include` receipt in `packages/jbuilder/lib/railtie.ts` is removed.
