---
title: "Close out parity for @blazetrails/sidekiq"
status: blocked
updated: 2026-12-29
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
blocked-by: "parity:api is 1,049/1,051 (sidekiq#16 has the audit). Needs: (1) the trails 0.1.0-alpha0.20 bump for Job.drain_all; branch trails-0.1.0-alpha0.20 is pushed, but the workflow failed because GitHub Actions is not permitted to create pull requests; (2) parity-inlined-from-pairs-a-module-that-only-a-module-includes merged in trails, released and bumped here, for Job::Iterable#initialize; (3) the operator's rulings on RFC 0409 open questions 1 and 2 (use of the Sidekiq name, LGPL legal review) before publishing; (4) a check that trailmap /packages/sidekiq matches CI, which is behind SSO."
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
