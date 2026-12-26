---
title: "Port Embedded and the systemd integration"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-manager-and-launcher, sidekiq-metrics]
deps-rfc: []
est-loc: 350
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:35:30Z"
assignee: "sidekiq-embedded-and-systemd"
blocked-by: null
closed-reason: null
---

## Context

`embedded.rb` (64 lines), `systemd.rb` (26) and `sd_notify.rb` (149, separately MIT licensed). `SdNotify.notify` writes to a Unix datagram socket, which Node's standard library cannot open.

## Acceptance criteria

- [ ] The files are ported, with `sd_notify.rb`'s own MIT notice kept.
- [ ] With no `NOTIFY_SOCKET`, `notify` returns nil. With one, it sends by the route chosen in the RFC's open question on systemd, and raises `NotifyError` on failure.
- [ ] The 17 tests of `systemd_test.rb` are ported; one that needs a datagram receiver the route cannot provide is `PERMANENT-SKIP` with the reason.
- [ ] `parity:api` lists no missing member in these files.
