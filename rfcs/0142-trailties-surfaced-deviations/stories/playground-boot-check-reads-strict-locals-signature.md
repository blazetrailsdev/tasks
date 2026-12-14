---
title: "Playground boot check reads a view's strict-locals signature (Template::STRICT_LOCALS_REGEX as a constant)"
status: draft
updated: 2026-12-02
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["browser-runtime"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11022 made the website playground report a syntax error in a `.tse`
view at boot (`packages/browser-runtime/lib/main.ts`, the `viewProblems`
block, calling `templateProblems` in
`packages/browser-runtime/lib/template-problems.ts`). That boot check passes
the default scope `{ view: "any" }`: it does not read the view's
`<%# locals: (...) %>` magic comment, so a malformed strict-locals signature
is reported only when the view is rendered (the playground README says so).

The check cannot read the signature the way the compile does because the
regex is private. Rails declares it as a public constant,
`ActionView::Template::STRICT_LOCALS_REGEX`
(`vendor/rails/v8.0.5.2/actionview/lib/action_view/template.rb:10`), read by
`strict_locals!` (`template.rb:366-368`). trails keeps it as a module-private
`const STRICT_LOCALS_REGEX` in `packages/actionview/lib/template.ts:43`, read
by `strictLocalsBang` (`template.ts:254-268`).

## Acceptance criteria

- `STRICT_LOCALS_REGEX` is reachable as a constant of `Template`, as in Rails
  (`template.rb:10`), with no new invented surface.
- The playground's boot check reads the signature with that constant, removes
  the comment from the source as `strict_locals!` does, and passes
  `localsSignature` in the scope, so a signature `parseLocalsSignature`
  rejects is a Problem on the view at boot.
- `packages/website/playground/test/template-problems.test.ts` covers a
  malformed signature, and the README line added in trails#11022 ("signature
  is checked only when its view is rendered") is removed.
