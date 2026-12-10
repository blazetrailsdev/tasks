---
title: "Header nav links overflow the bar between 641px and ~853px"
status: draft
updated: 2026-12-10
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

`app/assets/stylesheets/application.css` `.nav` / `.nav-links` (around line 193-290): above the 640px burger breakpoint the brand plus the eight nav links need about 853px. Measured in headless Chrome on /rfcs: `document.documentElement.scrollWidth` is 853 at 641, 660 and 768px. Before #267 it was 809 with the Search link, so this predates #267. #267 moved the header search to its own row at ≤900px but left the links row alone.

## Acceptance criteria

- `.nav`'s `scrollWidth` equals the viewport at every width from 641 to 1280px on /rfcs (e.g. links wrap, scroll inside `.nav-links`, or the burger breakpoint moves up).
- A test or measurement in the PR shows 641, 768 and 900px.
