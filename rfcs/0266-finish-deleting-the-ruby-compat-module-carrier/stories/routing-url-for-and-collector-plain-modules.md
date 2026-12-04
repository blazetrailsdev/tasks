---
title: "routing-url-for-and-collector-plain-modules"
status: blocked
updated: 2026-10-28
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: [routing-url-for-uses-reopenable]
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-10-28T17:49:26Z"
assignee: "routing-url-for-and-collector-plain-modules"
blocked-by: "Live include: ActionView::RoutingUrlFor.include(ActionDispatch::Routing::UrlFor) runs in actionview/railtie.rb:100 (trailties action-view.ts onLoad) after view classes include RoutingUrlFor, and Collector#generate_method_for_mime runs from Mime::Type.register_callback (collector.rb:21-23); both wait on the owner's live-include decision (same as actionpack-renderers-and-rendering-chain-without-live-include)"
closed-reason: null
---

## Context

Left over from `actionpack-proxy-and-url-for-module-super-sites`. Two carriers in that story's list could not convert there:

- `ActionDispatch::Routing::UrlFor` (`packages/actionpack/src/action-dispatch/routing/url-for.ts`, `new Module`). Rails: `vendor/rails/v8.0.2/actionpack/lib/action_dispatch/routing/url_for.rb:118` (`url_options`). Making it a plain module turned 46 actionpack tests red. Its copied `urlOptions` outranks the `super` link of actionview's `RoutingUrlFor` carrier (`packages/actionview/src/routing-url-for.ts:91-95`, `RoutingUrlFor.superMethod(this, "urlOptions")`; Rails `vendor/rails/v8.0.2/actionview/lib/action_view/routing_url_for.rb:124-126`), so a view's `url_options` stops reaching `controller.url_options`. The carrier modules in `action-dispatch/routing/route-set.ts` (`generateUrlHelpers`, `MountedHelpers`) also `mod.include(UrlFor)`. `MockController.build` in `action-controller/controller/routing.test.ts:126` reads `helpers.superMethod(this, "urlOptions")` and has to inline `Routing::UrlFor#url_options` (`default_url_options`).
- `AbstractController::Collector` moved to `collector-mime-methods-fixed-before-the-include` (2026-12-03), since RFC 0266 question 2 settles it. What remains here waits on question 3.

- `Integration::Runner` and `RoutingAssertions` (`packages/actionpack/src/action-dispatch/testing/integration.ts`, `testing/assertions/routing.ts`). Their `method_missing` / `respond_to_missing?` `super` reaches `ActiveRecord::TestFixtures`, which `vendor/rails/v8.0.2/railties/lib/rails/test_help.rb:19` includes into `ActiveSupport::TestCase` after `IntegrationTest` has been defined. A seated `super` is a snapshot and cannot see that later include. Converting them on trails#9390 reddened `packages/trailties/src/boot-app-test-help.trails.test.ts`. They wait on the same live-include decision.

Since 2026-12-04 (RFC 0266 Rulings): `RoutingUrlFor` is reopenable (RFC 0275's `routing-url-for-uses-reopenable`), so `Routing::UrlFor` included into it later reaches existing views through RFC 0275 § 3b. Only `Integration::Runner` / `RoutingAssertions` still wait on question 3.

## Acceptance criteria

- `routing/url-for.ts` is a plain-object module; its later include into the reopenable `RoutingUrlFor` reaches existing views, and a test pins that a view's `urlOptions` still reaches `controller.urlOptions` through `rbCallSuper` (the precedence that turned 46 tests red before).
- `Integration::Runner` and `RoutingAssertions` convert under the operator's answer to question 3.
- `pnpm parity:modules:tighten` lowers the actionpack and actionview marks.
