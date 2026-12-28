---
title: "Say the JS native page's last pane has a typo added"
status: draft
updated: 2026-12-28
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The caption under the JS native page's three panes (`packages/website/src/routes/is-js-native/+page.svelte:121`) says "Real files from an example app". The third pane is `examples/homepage/hero/feed.ts`, a scratch edit, and its header links to `examples/homepage/app/javascript/feed.ts`, which has no typo. A reader who follows the link does not find the line shown. Raised in review of trails#11983.

## Acceptance criteria

- The caption says a typo was added to the last file, or that pane's header is not linked, as the homepage does for its error pane.
