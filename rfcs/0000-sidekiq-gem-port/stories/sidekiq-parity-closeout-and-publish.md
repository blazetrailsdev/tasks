---
title: "Close out parity and publish @blazetrails/sidekiq"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-closeout
packages: [sidekiq]
deps:
  [
    sidekiq-ruby-interop,
    sidekiq-web-application,
    sidekiq-monitor,
    sidekiq-embedded-and-systemd,
    sidekiq-iterable-enumerators,
    sidekiq-testing,
    sidekiq-active-job-and-rails,
    sidekiq-transactional-client,
  ]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The last step. Until it lands the package stays `private: true`.

## Acceptance criteria

- [ ] `parity:api` and `parity:test` read 100% outside the unported files, and every skip is `PERMANENT-SKIP`.
- [ ] The published tarball contains the licence texts and the NOTICE.
- [ ] No package in the trails repository depends on `@blazetrails/sidekiq`, and `trails new` does not offer it by default.
