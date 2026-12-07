---
title: "Console placeholder and hint name the app's own model"
status: done
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11218
claim: "2026-12-07T04:11:33Z"
assignee: "playground-console-hint-fits-the-app"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). The console placeholder (`packages/website/playground/index.html:158`) and the top hint banner (`index.html:57`) say `await Post.count()` in every app, including a new app with no `Post` model.

## Acceptance criteria

- [ ] Placeholder and hint name the app's first model (`await Trail.count()`), or a generic hint when the app has none
- [ ] Updates after a generator adds the first model
