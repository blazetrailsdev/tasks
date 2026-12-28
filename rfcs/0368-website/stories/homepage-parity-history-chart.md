---
title: "homepage-parity-history-chart"
status: draft
updated: 2026-12-28
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The homepage prototype drew upstream tests matched over time, March to December 2026, as a mountain
(Trailmap's "Matched vs total" chart, `app/views/packages/show.html.tse` in trailmap). The homepage
shipped with only the current total, read from `package-summary.json` through `loadParity`
(`packages/website/src/lib/parity.ts`, the `tests` field) and rendered in the "% of the way up"
section of `packages/website/src/routes/+page.svelte`.

The history lives only in Trailmap's stats database (`test_compare_stats` joined to
`pull_requests.merged_at`). The site build cannot read it: Trailmap requires sign-in, and
`package-summary.json` holds one commit's figures.

## Acceptance criteria

- A dated series of total upstream tests matched and compared is available to the site build, from an
  export Trailmap writes or from past CI `parity-outputs-<sha>` artifacts.
- Partial or scoped runs, whose totals dip sharply, are left out of the series.
- The homepage's "% of the way up" section draws the series, labels its first and latest points, and
  gives the chart a text alternative.
- A missing or unreadable series leaves the section as it is today and does not fail the build.
