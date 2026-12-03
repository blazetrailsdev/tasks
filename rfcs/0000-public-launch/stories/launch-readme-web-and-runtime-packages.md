---
title: "READMEs from scratch: the Rack, CLI, loader and app-gem packages"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: packaging
packages:
  [
    "rack",
    "rackup",
    "rake",
    "thor",
    "zeitwerk",
    "i18n",
    "globalid",
    "turbo",
    "stimulus",
    "solid-cable",
    "solid-cache",
    "solid-queue",
    "jbuilder",
    "geared-pagination",
    "web-push",
    "listen",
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

RFC § 4 item 1. Batch two of four. Packages: rack, rack-cache, rack-cors, rack-proxy, rack-session, rack-test, rackup, rake, thor, zeitwerk, listen, i18n, globalid, turbo, stimulus, solid-cable, solid-cache, solid-queue, jbuilder, geared-pagination, warden, web-push.

## Acceptance criteria

- [ ] Each package has a README written from scratch on the template, naming the gem and version it ports.
- [ ] Each example runs in CI.
- [ ] `warden` states its port status plainly (RFC 0220).
- [ ] The readiness gate reports the README column green for all twenty-two.
