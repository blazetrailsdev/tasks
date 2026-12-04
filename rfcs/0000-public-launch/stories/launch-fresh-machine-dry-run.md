---
title: "Launch dry run: a fresh machine, the website only, every bar item checked"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: release
packages: ["website"]
deps:
  [
    launch-rails-8-1-upgrade-landed,
    launch-website-getting-started-and-limits,
    launch-docs-accuracy-pass,
    launch-api-reference-all-packages,
    launch-examples-built-and-listed,
    launch-community-files,
    launch-playground-three-browser-ci,
    launch-openapi-on-bookshelf,
    launch-npm-publish-dry-run,
    launch-campfire-in-the-playground,
    launch-readme-framework-packages,
    launch-readme-web-and-runtime-packages,
    launch-readme-format-and-system-packages,
    launch-readme-tooling-packages,
    launch-license-notices,
    launch-security-policy,
    launch-agents-md-distribute,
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

RFC § 1 lists nine bar items. This is the one story that checks all of them together, after the 8.1, surfaces and Campfire lines have all landed, from a machine that has never seen the repo.

## Acceptance criteria

- [ ] A fresh container with only Node and pnpm follows the website from the landing page. Each of the nine bar items is checked, with timings and the commands run, in the PR body.
- [ ] A failure whose fix is under 50 lines is fixed in this PR. A larger one becomes a new story in this RFC, and this story is blocked on it.
- [ ] Re-run once those stories land; the story closes on a run where every bar item passes.
