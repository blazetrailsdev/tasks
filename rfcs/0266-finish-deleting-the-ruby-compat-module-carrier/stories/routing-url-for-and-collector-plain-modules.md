---
title: "Integration::Runner and RoutingAssertions become plain modules, with TestFixtures included before they are seated"
status: blocked
updated: 2026-12-06
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: "2026-12-06T17:41:36Z"
assignee: "routing-url-for-and-collector-plain-modules"
blocked-by: "boot-app-test-help.trails.test.ts statically imports @blazetrails/actionpack/testing (include(IntegrationTest, Runner) seats at module eval) before its beforeAll imports test-help (include(TestCase, TestFixtures)); no port-controlled order puts TestFixtures first, so seated super misses TestFixtures#method_missing (this.posts). Needs operator decision: reorder the test's imports or accept the limit. WIP on branch routing-url-for-and-collector-plain-modules-e2ad."
closed-reason: null
---

## Context

Left over from `actionpack-proxy-and-url-for-module-super-sites`. The id predates two splits: `Routing::UrlFor` / `RoutingUrlFor` moved to `routing-url-for-plain-modules-through-reopenable` and `Collector` to RFC 0275's `collector-mime-methods-use-reopenable` (both 2026-12-04). Kept for the record:

- `ActionDispatch::Routing::UrlFor` (`packages/actionpack/lib/action-dispatch/routing/url-for.ts`, `new Module`). Rails: `vendor/rails/v8.0.5.2/actionpack/lib/action_dispatch/routing/url_for.rb:118` (`url_options`). Making it a plain module turned 46 actionpack tests red. Its copied `urlOptions` outranks the `super` link of actionview's `RoutingUrlFor` carrier (`packages/actionview/lib/routing-url-for.ts:91-95`, `RoutingUrlFor.superMethod(this, "urlOptions")`; Rails `vendor/rails/v8.0.5.2/actionview/lib/action_view/routing_url_for.rb:124-126`), so a view's `url_options` stops reaching `controller.url_options`. The carrier modules in `action-dispatch/routing/route-set.ts` (`generateUrlHelpers`, `MountedHelpers`) also `mod.include(UrlFor)`. `MockController.build` in `action-controller/controller/routing.test.ts:126` reads `helpers.superMethod(this, "urlOptions")` and has to inline `Routing::UrlFor#url_options` (`default_url_options`).
- `AbstractController::Collector`: now RFC 0275's `collector-mime-methods-use-reopenable` (reopenable, operator 2026-12-04).

What remains here:

- `Integration::Runner` and `RoutingAssertions` (`packages/actionpack/lib/action-dispatch/testing/integration.ts`, `testing/assertions/routing.ts`). Their `method_missing` / `respond_to_missing?` `super` reaches `ActiveRecord::TestFixtures`, which `vendor/rails/v8.0.5.2/railties/lib/rails/test_help.rb:19` includes into `ActiveSupport::TestCase` after `IntegrationTest` has been defined. A seated `super` is a snapshot and cannot see that later include. Converting them on trails#9390 reddened `packages/trailties/test/boot-app-test-help.trails.test.ts`. RFC 0266 question 3 was answered C on 2026-12-05: `super` stays seated, `TestFixtures` is included first where the port controls the order, and a later include is a permanent limit.

## Acceptance criteria

- `Integration::Runner` and `RoutingAssertions` are plain-object modules with no `new Module(` or `superMethod(`; their `method_missing` / `respond_to_missing?` `super` is `rbCallSuper`, resolved from a seat (RFC 0266 question 3, option C, 2026-12-05).
- trailties' `test_help` includes `TestFixtures` into `ActiveSupport::TestCase` before the integration modules are seated, so `boot-app-test-help.trails.test.ts` passes unchanged. If no load order achieves that, the story stops and reports the order it found; it does not skip the test or add call-time resolution.
- This PR is the one owner of the question 3 sentence in CLAUDE.md (§ "A Ruby module is a JS object or a JS class"): a `TestFixtures` include after the integration modules are seated is not seen by their `super`, a permanent limit. `claude-md-records-live-include-rulings` is done and covered questions 1 and 2 only.
- A comment at `Runner`'s and `RoutingAssertions`' `method_missing` (the `rbCallSuper` seating sites in `integration.ts` and `testing/assertions/routing.ts`) cites that CLAUDE.md sentence.
- `pnpm parity:modules:tighten` lowers the actionpack marks.
