---
title: "Routing::UrlFor and ActionView's RoutingUrlFor drop the carrier through the reopenable later include"
status: done
updated: 2026-12-05
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: needs-ruling
packages: [actionpack, actionview]
deps: [routing-url-for-uses-reopenable]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11109
claim: "2026-12-05T04:02:44Z"
assignee: "abstract-controller-rendering-drops-the-carrier"
blocked-by: null
closed-reason: null
---

## Context

Split out of `routing-url-for-and-collector-plain-modules` (2026-12-04), whose remaining sites wait on RFC 0266 question 3.

`ActionDispatch::Routing::UrlFor` (`packages/actionpack/lib/action-dispatch/routing/url-for.ts`, `vendor/rails/v8.0.5.2/actionpack/lib/action_dispatch/routing/url_for.rb`) and actionview's `RoutingUrlFor` (`packages/actionview/lib/routing-url-for.ts`, `vendor/rails/v8.0.5.2/actionview/lib/action_view/routing_url_for.rb:124-126`) are `new Module` carriers; `RoutingUrlFor#url_options` reaches `UrlFor`'s through `RoutingUrlFor.superMethod(this, "urlOptions")`. The railtie includes `Routing::UrlFor` into `RoutingUrlFor` after views include it. An earlier attempt to make `UrlFor` plain turned 46 actionpack tests red: its copied `urlOptions` outranked the carrier's `super` link.

RFC 0275's `routing-url-for-uses-reopenable` marks `RoutingUrlFor` reopenable and removes its hand-written includer list, so the later include reaches existing views (RFC 0275 § 3b). It does not take either module off the carrier; this story does.

## Acceptance criteria

- [ ] `routing/url-for.ts` and actionview's `routing-url-for.ts` are plain-object modules with no `new Module(` or `superMethod(`; each `super` is `rbCallSuper`.
- [ ] A test pins that, after `Routing::UrlFor` is included into the reopenable `RoutingUrlFor` later, an existing view's `urlOptions` still reaches `controller.urlOptions`.
- [ ] `route-set.ts`'s `generateUrlHelpers` / `MountedHelpers` include of `UrlFor` and `routing.test.ts`'s `MockController.build` read no `superMethod`.
- [ ] `pnpm parity:modules:tighten` lowers the actionpack and actionview marks.
