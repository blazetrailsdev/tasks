---
title: "no-freeform-comments drops a receipt that follows @internal on one line"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: local-tooling
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12203
claim: "2027-01-02T01:31:47Z"
assignee: "attribute-on-load-include-to-hook-target-class"
blocked-by: null
closed-reason: null
---

## Context

`eslint --fix` deletes a receipt when it shares a one-line JSDoc with another tag. In `keptLines` (`packages/parity/eslint/no-freeform-comments.mjs:232-270`), a one-line comment is matched once by `INLINE_KEPT_TAG_RE`. Only the first tag becomes a block, and `renderTag` then reduces `@internal` to the bare tag.

    /** @internal @noRailsEquivalent CONVERGEABLE some-story */   ->   /** @internal */

Reproduced on trails `9541a7e375` by linting a new file under `packages/redis/lib/`. On trails#11741 the pre-commit hook removed eight receipts this way without a message, and the first sign was `parity:api:extra:gate` failing with `internal: mark 5 → current 13`.

The 17 one-line pairs in `packages/ruby-compat/lib/net/` survive only because each also has a `vendor/ruby/<file>:<line>` citation, which `DIRECTIVE_RE` keeps verbatim.

## Acceptance criteria

- [ ] A one-line JSDoc holding several kept tags keeps every one of them, with its permanence token and story id.
- [ ] A one-line receipt that `renderTag` cannot reduce is left as written, also when `@internal` comes first.
- [ ] A case in `no-freeform-comments.test.mjs` covers each and fails without the change.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`/** @internal @noRailsEquivalent CONVERGEABLE some-story */` still becomes `/** @internal */`.
