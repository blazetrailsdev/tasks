---
title: "test-compare: credit parameterised shared-example helpers under each describe"
status: done
updated: 2026-12-07
rfc: "0279-useragent-extraction"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11217
claim: "2026-12-07T03:45:30Z"
assignee: "test-compare-credits-parameterised-shared-helpers"
blocked-by: null
closed-reason: null
---

## Context

`packages/useragent/test/browsers/libavformat-user-agent.test.ts` mirrors
`vendor/useragent/v0.16.11/spec/browsers/libavformat_user_agent_spec.rb`, whose
two `describe` blocks (`:23`, `:32`) each `it_behaves_like` two shared example
groups, one parameterised (`|version|`). The TS port spells them as
`sharedLibavformat()` and `sharedLibavformatHasVersionNumber(version)` called
inside each `describe`, the shape every other useragent spec uses.

`pnpm parity:changed` on trails#11214 reported the four helper tests as
WRONG DESCRIBE (credited outside their `describe`) and the second describe's
four copies as missing: 4 OK / 4 Desc / 4 Miss of 8. Non-parameterised helpers
called from many describes (`sharedSafariBrowser` in webkit) credit fully, so
the gap is in how `packages/parity/lib/test-compare/extract-ts-core.ts`
(`collectHelpers`, ~:278) folds a helper that takes an argument, or one whose
`it` title is a template literal.

## Acceptance criteria

- [ ] test-compare credits all 8 libavformat tests under their Ruby describes
- [ ] no change to the test file needed; fix lives in the extractor
