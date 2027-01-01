---
title: "Close out parity for @blazetrails/sidekiq"
status: blocked
updated: 2027-01-01
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-closeout
packages: [sidekiq]
deps:
  [
    sidekiq-ruby-interop,
    sidekiq-web-application,
    sidekiq-monitor,
    sidekiq-client-tests,
    sidekiq-job-tests,
    sidekiq-job-retry-tests,
    sidekiq-processor-and-middleware-tests,
    sidekiq-tracks-new-trails-releases,
    trailmap-syncs-the-sidekiq-repository,
  ]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: "2026-12-29T02:45:36Z"
assignee: "sidekiq-parity-closeout-and-publish"
blocked-by: "Needs the operator's check that trailmap /packages/sidekiq shows the same numbers as sidekiq main's CI, which is behind SSO. CI run 53070352090 (sidekiq#23, trails 0.1.0-alpha0.22) reads methods 1051/1051, files 51/51, inheritance 41/41, arity 578/578, params 383/383, tests 729/729 with 6 permanent skips. The earlier parity blocker has cleared: trails#12108 is in 0.1.0-alpha0.22, bumped by sidekiq#22."
closed-reason: null
---

## Context

The last step. The package stays `private: true`: on 2026-12-30 the operator moved publishing to
`sidekiq-publish-to-npm` in RFC 0444, so the story id is wider than the story.

## Acceptance criteria

- [ ] `parity:api` and `parity:test` read 100% outside the unported files, and every skip is `PERMANENT-SKIP`.
- [ ] The tarball `pnpm pack` builds contains the licence texts and the NOTICE.
- [ ] No package in the trails repository depends on `@blazetrails/sidekiq`, and `trails new` does not offer it by default.
- [ ] trailmap syncs this repository, and `/packages/sidekiq` shows the same numbers as CI.
- [ ] Every parity problem met during the port has a story in the `parity` backlog RFC. This repository has no local patch or workaround for one.
