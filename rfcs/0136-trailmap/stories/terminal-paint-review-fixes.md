---
title: "Land #222's review fixes: paintScreen staleness by node identity, whole-screen fallback for a tag crossing a line, terminal attributes follow the markup"
status: in-progress
updated: 2026-11-30
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trailmap#224
claim: "2026-11-30T14:43:25Z"
assignee: "preview-reads-ringo-through-get-only-proxy"
blocked-by: null
closed-reason: null
---

## Context

PR #222 merged before its review findings were addressed. A draft of the fixes is on branch
`terminal-paint-review-fixes` (commit 239ea6d). It is **not yet green**: two tests in
`test/assets/pane-loop.test.js:98-110` pass plain objects with no `childNodes`, so the new
`intact()` check throws. Give those tests a real element (happy-dom) or guard `intact`.

The findings, all in `app/assets/javascripts/pane-loop.js` `paintScreen` and `dashboard.js`:

1. `pane-loop.js:80`: the `was.html === html` early return runs before the staleness check, so
   a foreign rewrite followed by an unchanged screen leaves the foreign content in place.
2. `pane-loop.js:84`: staleness is judged only by child count, so a foreign rewrite with the
   same node count gets per-line deltas applied to the wrong nodes. Check node identity instead
   (the branch keeps `nodes` in `drawn`).
3. Per-line painting assumes no tag crosses `\n`, and nothing guarantees that. The branch falls
   back to a whole-screen `innerHTML` when any line is unbalanced.
4. `dashboard.js:282`: the `turbo:before-morph-element` veto also drops attribute changes on the
   `<pre>`. The branch syncs the attributes by hand, then vetoes.

## Acceptance criteria

- The branch's changes land, with `pnpm test` green.
- A test for each of the following: same screen after a foreign rewrite repaints; a same-count
  foreign rewrite repaints whole; a span crossing `\n` renders as one whole screen; a vetoed
  terminal still picks up an attribute change from the markup.
- Re-measure the dashboard with 3 terminals against live ringo; the longest task stays under 100 ms.
