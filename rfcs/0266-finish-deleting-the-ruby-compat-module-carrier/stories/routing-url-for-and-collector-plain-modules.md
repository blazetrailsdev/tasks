---
title: "Integration::Runner and RoutingAssertions reach a later-included TestFixtures (RFC 0266 question 3)"
status: blocked
updated: 2026-12-05
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-10-28T17:49:26Z"
assignee: "routing-url-for-and-collector-plain-modules"
blocked-by: "RFC 0266 open question 3 (B: rbCallSuper resolves at call time, or C: permanent limit) is still unanswered; it now gates only Integration::Runner and RoutingAssertions (on trails origin/main 2026-12-04: integration.ts:598 Runner and testing/assertions/routing.ts:429 RoutingAssertions are new Module carriers with superMethod reads). The Collector and RoutingUrlFor railtie sites moved to collector-mime-methods-use-reopenable (done) and routing-url-for-plain-modules-through-reopenable."
closed-reason: null
---

## Context

Left over from `actionpack-proxy-and-url-for-module-super-sites`. The id predates two splits: `Routing::UrlFor` / `RoutingUrlFor` moved to `routing-url-for-plain-modules-through-reopenable` and `Collector` to RFC 0275's `collector-mime-methods-use-reopenable` (both 2026-12-04). Kept for the record:

- `ActionDispatch::Routing::UrlFor` (`packages/actionpack/src/action-dispatch/routing/url-for.ts`, `new Module`). Rails: `vendor/rails/v8.0.2/actionpack/lib/action_dispatch/routing/url_for.rb:118` (`url_options`). Making it a plain module turned 46 actionpack tests red. Its copied `urlOptions` outranks the `super` link of actionview's `RoutingUrlFor` carrier (`packages/actionview/src/routing-url-for.ts:91-95`, `RoutingUrlFor.superMethod(this, "urlOptions")`; Rails `vendor/rails/v8.0.2/actionview/lib/action_view/routing_url_for.rb:124-126`), so a view's `url_options` stops reaching `controller.url_options`. The carrier modules in `action-dispatch/routing/route-set.ts` (`generateUrlHelpers`, `MountedHelpers`) also `mod.include(UrlFor)`. `MockController.build` in `action-controller/controller/routing.test.ts:126` reads `helpers.superMethod(this, "urlOptions")` and has to inline `Routing::UrlFor#url_options` (`default_url_options`).
- `AbstractController::Collector`: now RFC 0275's `collector-mime-methods-use-reopenable` (reopenable, operator 2026-12-04).

What remains here:

- `Integration::Runner` and `RoutingAssertions` (`packages/actionpack/src/action-dispatch/testing/integration.ts`, `testing/assertions/routing.ts`). Their `method_missing` / `respond_to_missing?` `super` reaches `ActiveRecord::TestFixtures`, which `vendor/rails/v8.0.2/railties/lib/rails/test_help.rb:19` includes into `ActiveSupport::TestCase` after `IntegrationTest` has been defined. A seated `super` is a snapshot and cannot see that later include. Converting them on trails#9390 reddened `packages/trailties/src/boot-app-test-help.trails.test.ts`. They wait on the same live-include decision.

## Acceptance criteria

- `Integration::Runner` and `RoutingAssertions` convert under the operator's answer to RFC 0266 question 3 (B: call-time `super` resolution; C: a permanent limit), and `boot-app-test-help.trails.test.ts` passes.
- `pnpm parity:modules:tighten` lowers the actionpack marks.
