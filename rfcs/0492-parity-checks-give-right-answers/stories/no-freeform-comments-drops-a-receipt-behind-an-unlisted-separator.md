---
title: "no-freeform-comments drops a receipt behind a separator it does not list"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

`splitInlineTags` in `packages/parity/eslint/no-freeform-comments.mjs` splits a one-line comment at the separators `INLINE_NEXT_TAG_RE` lists. A later tag behind any other separator is lost under `eslint --fix`: `/** @internal [@noRailsEquivalent PERMANENT] */` becomes `/** @internal */` (ran, in review of trails#12203). No comment in the tree has this shape today.

## Acceptance criteria

- [ ] Where a later kept tag with its own permanence token, outside backticks, would be dropped, the rule splits it out or leaves the comment as written, whatever separates the tags.
- [ ] A tag name inside a reason (`PERMANENT unlike the @internal one`) is still prose.
- [ ] `no-freeform-comments.test.mjs` covers the bracket case and one separator no list names.
