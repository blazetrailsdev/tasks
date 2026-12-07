---
title: "Editor: no stray > after %> in .tse, no doubled braces, consistent auto-indent"
status: in-progress
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11227
claim: "2026-12-07T14:24:22Z"
assignee: "fallback-turn-blocking-waits-release-children"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). In `.tse` files, typing `<%= … %>` or `</header>` repeatedly left a stray `>` that reached the rendered page (3 times in one session): HTML auto-close-tag does not understand `<% %>`. In a `.ts` helper, typing `{` sometimes produced a doubled `}` (bracket auto-close / typeover), giving "Declaration or statement expected". Auto-indent was inconsistent between files (piling up vs none). Editor setup: `packages/website/playground/src/host/editor.ts`.

## Acceptance criteria

- [ ] `.tse` language config treats `<% %>` / `<%= %>` as delimiters; no stray `>` after typing `%>` or a closing tag
- [ ] Typing or pasting a block with braces never leaves an unbalanced extra `}`
- [ ] Auto-indent is consistent across .ts and .tse
- [ ] Editor tests or smoke cover the three cases
