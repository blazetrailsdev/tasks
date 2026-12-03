---
title: "Launch dry run: a fresh machine, the website only, every bar item checked"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: release
packages: ["website"]
deps:
  [
    launch-website-getting-started-and-limits,
    launch-playground-three-browser-ci,
    launch-openapi-on-bookshelf,
    launch-npm-publish-dry-run,
  ]
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § 1 lists six bar items.

## Acceptance criteria

- A fresh container with Node and pnpm only follows the website; each bar item is checked and recorded in the PR body with timings.
- Each failure is fixed here if small or filed as a story in this RFC.
