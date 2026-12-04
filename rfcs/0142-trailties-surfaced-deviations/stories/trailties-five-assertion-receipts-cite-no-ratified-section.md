---
title: "Five trailties assertion receipts cite no ratified section (authentication generator, dbs_test schema comment)"
status: in-progress
updated: 2026-12-04
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: [trailties]
deps: []
deps-rfc: []
est-loc: 60
priority: 1
pr: trails#11076
claim: "2026-12-04T00:36:12Z"
assignee: "trailties-five-assertion-receipts-cite-no-ratified-section"
blocked-by: null
closed-reason: null
---

## Context

Five assertion receipts in trails `scripts/test-compare/assertion-receipts/trailties.ts`
drop a Rails assertion without citing a ratified section of `CLAUDE.md` or
`packages/trailties/CLAUDE.md`. Found by the baseline comparison against the
`rails-8.0.2` tag for `retire-the-rails-ledger-and-prune-v8-0-2`
(trails#10987), whose reviewer asked that they be tracked.

- `generators/authentication_generator_test.rb › AuthenticationGeneratorTest ›
authentication generator` (receipts at `trailties.ts:277-292`):
  `vendor/rails/v8.0.5.2/railties/test/generators/authentication_generator_test.rb:38`
  asserts `"class ApplicationController < ActionController::Base\n"` and `:39`
  asserts `"  include Authentication\n"`, the first two lines of the generated
  controller. The trails generator emits
  `export class ApplicationController extends ActionController.Base {` and an
  `include(this, Authentication)` in a static block after the
  `declare static` surface line.
- `… › authentication generator with api flag` (`trailties.ts:294-309`): the
  same two assertions at `authentication_generator_test.rb:83-84`.
- `application/rake/dbs_test.rb › RakeDbsTest › db:prepare does not dump
schema when dumping is disabled` (`trailties.ts:21`):
  `vendor/rails/v8.0.5.2/railties/test/application/rake/dbs_test.rb:828`
  writes `"# Not touched"` as `db/schema.rb` and later asserts the file still
  reads that. A TypeScript `db/schema.ts` cannot hold a `#` comment.

Each reason is true, but none names a ruling, so nothing says whether the
assertion is permanently unportable or should be ported in its TypeScript
spelling (assert the generated TS class line and include line; write
`// Not touched` and assert it is unchanged).

## Acceptance criteria

- [ ] Each of the five assertions is either ported in its TypeScript
      spelling, with its receipt deleted, or its receipt cites a section the
      operator has ratified for "a generated file is TypeScript, so an
      assertion on its Ruby text is ported as the TS text".
- [ ] `pnpm parity:test --assertions --package trailties` stays green, and
      `scripts/test-compare/assertion-receipts/trailties.ts` has no receipt
      whose reason cites neither a Rails-side fact that cannot exist in
      trails nor a ratified section.
