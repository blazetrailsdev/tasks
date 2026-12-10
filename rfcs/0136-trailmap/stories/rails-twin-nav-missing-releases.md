---
title: "Rails twin layout nav has no Releases link"
status: draft
updated: 2026-12-10
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rails/app/views/layouts/application.html.erb:27`: `nav_items` lists RFCs, Backlog, Dashboard, Packages, Audits, Deploys and Sessions. `app/views/layouts/application.html.tse:24` also has Releases (added in #260), and its `ringoBacked` set includes it. The two layouts render different navs, which CLAUDE.md's same-outputs rule forbids. If the twin has no /releases page yet, record that in `rails/DEVIATIONS.md` instead.

## Acceptance criteria

- Both layouts render the same nav links in the same order with the same `data-turbo-prefetch` attributes, or `rails/DEVIATIONS.md` explains why Releases is absent from the twin.
