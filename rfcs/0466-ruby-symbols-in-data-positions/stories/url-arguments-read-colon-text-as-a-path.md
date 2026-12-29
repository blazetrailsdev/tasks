---
title: "redirectTo and urlFor treat text that starts with a colon as a path"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: values
packages: ["actionpack", "actionview"]
deps: ["ruby-compat-core-answers-a-js-symbol"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#12000
claim: "2026-12-28T16:06:59Z"
assignee: "url-arguments-read-colon-text-as-a-path"
blocked-by: null
closed-reason: null
---

## Context

`_computeRedirectToLocation` (`packages/actionpack/lib/action-controller/metal/redirecting.ts:177`) sends a
`:`-prefixed string to `urlFor`, which calls the route helper of that name
(`action-dispatch/routing/url-for.ts:107-112`). `redirectTo(params.get("returnTo"))` with `:admin` calls the
controller's `adminUrl()`. Rails treats the String as a relative path
(`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/redirecting.rb:215-220`) and only a Symbol
as a route (`action_dispatch/routing/url_for.rb:192-193`). This was run against the ported functions
with a stub host, not in a booted app.

ActionView has the same test at `packages/actionview/lib/routing-url-for.ts:51,86` and
`helpers/url-helper.ts:78`, where `":back"` is a Symbol.

## Acceptance criteria

- [ ] `redirectTo(":admin")` takes the String arm, including the path-relative check.
- [ ] `urlFor(":text")` answers its argument; `urlFor(Symbol.for("admin"))` calls the named route.
- [ ] `linkTo("Back", Symbol.for("back"))` answers the referrer. The old `":back"` is a String, and every caller in `packages/` and `examples/` is changed.
- [ ] Polymorphic arrays (`[":admin", post]`) are decided in the PR and the reason is stated.
- [ ] A request test in a real controller covers a user-supplied `:admin`.
