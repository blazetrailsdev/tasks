---
title: "READMEs from scratch: the framework packages"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: packaging
packages:
  [
    "actioncable",
    "actionmailbox",
    "actionmailer",
    "actionpack",
    "actiontext",
    "actionview",
    "activejob",
    "activemodel",
    "activerecord",
    "activestorage",
    "activesupport",
    "arel",
    "trailties",
  ]
deps: [launch-readme-template-and-root]
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § 4 item 1. Batch one of four. Packages: actioncable, actionmailbox, actionmailer, actionpack, actiontext, actionview, activejob, activemodel, activerecord, activerecord-cli, activestorage, activesupport, arel, trailties, trails.

## Acceptance criteria

- [ ] Each package has a README written from scratch on the template; no paragraph is carried over from the old file without being re-checked against the code.
- [ ] Each example runs: it is copied into a test (or the package docs example suite) that CI executes.
- [ ] `launch-package-readiness-gate` reports the README column green for all fifteen.
