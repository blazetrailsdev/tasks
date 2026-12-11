---
title: "naming-shape pairs module-body ivars and class variables as ivar mirrors"
status: in-progress
updated: 2026-12-11
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11344
claim: "2026-12-11T01:02:54Z"
assignee: "call-args-naming-actionview-helpers-leftovers"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:naming-shape` (`packages/parity/lib/api-compare/lint-naming-shape.ts:304-305`) treats a leading-`_` name as an ivar mirror only when it matches a per-class entry in `rails-api.json`'s `ivars`. Two Ruby shapes never reach that list, so faithful mirrors are labelled `invented`:

- **Module-body ivars.** `GlobalID::Locator`'s `@locators = {}` (`vendor/globalid/*/lib/global_id/locator.rb:157`) is assigned in the module body, outside any method. Only `BlockLocator`'s `@locator` is recorded. This blocks converging `_resetLocators` onto a `Locator._locators` mirror.
- **Class variables.** `Mail`'s `@@delivery_notification_observers` / `@@delivery_interceptors` (`vendor/mail/2.8.1/lib/mail/mail.rb:188-189`). `collect_assigned_ivars` (`packages/parity/lib/api-compare/extract-ruby-api.rb:5706-5715`) can already collect cvars, but its result is never written to `ivars`. `packages/mail/lib/mail.ts:99-100` `_deliveryNotificationObservers` / `_deliveryInterceptors` mirror them.

Separately, two rows are Rails' own leading underscores that the gate pairs with the wrong file: activejob `test-helper.ts:61` `_queueAdapter` is `class_attribute :_queue_adapter` (`vendor/rails/v8.1.4.1/activejob/lib/active_job/queue_adapter.rb`), and `serializers.ts:29` `_additionalSerializers` is `mattr_accessor :_additional_serializers` (`activejob/lib/active_job/serializers.rb`).

## Acceptance criteria

- `extract-ruby-api.rb` records module-body ivar assignments and class variables against their owning module or class, and `lint-naming-shape.ts` pairs `_<camel>` with them (rule 2(b)).
- The mail cvar rows and the activejob rows drop out of `--list` with no change to package code.
- `globalid` `_resetLocators` converges onto a `Locator` ivar mirror, and tests reset it there.
