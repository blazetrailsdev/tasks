---
title: "Launch: Campfire, ported to trails, live on AWS as Firepit"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: surfaces
packages: ["examples"]
deps: [campfire-system-tests]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0262 ports Campfire (`basecamp/once-campfire` `v1.5.13`, MIT) as an
example app; `campfire-system-tests` is its last app story. Campfire is a
single-server app on SQLite with Action Cable, Active Storage and web push.
`examples/twelve-dollar-server` is the repo's existing single-box deploy
example. Bar item 8 of this RFC needs it live for seven days before launch.

## Acceptance criteria

- [ ] Infrastructure as code in `examples/` (one EC2 instance or Lightsail box
      with an EBS volume for the SQLite database and Active Storage files, TLS,
      and `firepit.blazetrails.dev`, per the RFC's Open question 4). No secret is committed; the VAPID
      keys and `SECRET_KEY_BASE` come from SSM Parameter Store.
- [ ] A deploy command that builds from `main`, ships and restarts with no
      dropped WebSocket longer than a reconnect.
- [ ] The demo settings from the RFC's Open question 5: rate-limited sign-up, one public
      room, a nightly database reset, an owner-only admin account.
- [ ] Health check and uptime alerting to the owner; a daily SQLite backup to
      S3.
- [ ] Visitors see the name Firepit (hostname, page title, app name); the
      footer credits `basecamp/once-campfire` and its licence, and no 37signals
      logo or artwork is shown.
- [ ] A trademark search for "Firepit" in software is recorded in the PR
      before the DNS record goes up.
- [ ] It runs seven consecutive days with no unplanned restart, recorded in
      the PR, before `launch-fresh-machine-dry-run` closes.
