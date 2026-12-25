---
title: "The packages table cuts off its right-hand columns at 1280px"
status: draft
updated: 2026-12-25
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

At a 1280px window, `/packages?view=table` cuts off its right-hand columns: "Left" and those after it are reached only by scrolling the table sideways.

The table is `app/views/packages/index.html.tse:43` (`.pkg-table-wrap` around `table.pkg-index`), with `rails/app/views/packages/index.html.erb` as its twin; `.pkg-table-wrap` is `overflow-x: auto` in `app/assets/stylesheets/application.css:1539`. The last column was already cut off. trailmap#293 widened "Ported" and "Left" by showing the API cell's note (`not run`, `not enrolled`) there in place of a dash, which its review asked for, and that pushed "Left" out of view too. The screenshot is `table.png` on trailmap's `screenshots/pr-293` branch, taken with one package's gates set to `not-run`.

## Acceptance criteria

- At 1280px, every column of the packages table is visible without sideways scrolling, including when a row shows `not run` or `not enrolled`.
- No column is removed, and a missing API figure still reads as `not run` or `not enrolled` in the row, not as 0 or a blank.
- A narrower window still scrolls the table inside its wrapper, not the page.
- Both apps render the same markup, and the PR carries a 1280px screenshot.
