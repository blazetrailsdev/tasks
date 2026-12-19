---
title: "/search reports its totals by kind and takes a kind filter, so the header modal's chips count and scope every hit"
status: draft
updated: 2026-12-19
rfc: "0136-trailmap"
cluster: null
packages: []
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

trailmap#281 gave the header search modal scope chips (All / RFCs N / Stories N). `app/assets/javascripts/header-search.js:91` counts each kind over the rows it read from the first page of `/search?q=`, capped at `HEADER_SEARCH_MAX` (8) per kind. So a query with 298 hits shows "RFCs 8 · Stories 8", and picking a chip scopes only those 16 rows, not every hit. `/search` (`app/views/searches/show.html.tse`, SearchesController) has no per-kind totals and no kind parameter.

## Acceptance criteria

- `/search` takes `kind=rfc|story` and returns only that kind, with the pager following it.
- The results header carries the total of each kind (e.g. `data-total-rfc` / `data-total-story`), and `searchRows` reads them, so the chips show true totals.
- Picking a chip re-runs the modal's search with `kind=`, and "All results" links to the page with the same kind.
- The same change lands in the `rails/` twin's SearchesController and view, and both apps return the same counts for one database.
