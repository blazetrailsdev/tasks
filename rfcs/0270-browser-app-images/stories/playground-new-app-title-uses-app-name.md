---
title: "A new app's layout title is the app's name"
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
claim: "2026-12-07T04:11:30Z"
assignee: "playground-new-app-title-uses-app-name"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). A new app named "Trailhead" has a layout `<title>` hard-coded to "My app". Starter templates: `packages/website/playground/src/host/templates.ts`.

## Acceptance criteria

- [ ] Creating an app writes its name into `app/views/layouts/application.html.tse`'s `<title>` (escaped)
- [ ] The tab title (`playground-tab-shows-hosted-app-title`) then shows it
