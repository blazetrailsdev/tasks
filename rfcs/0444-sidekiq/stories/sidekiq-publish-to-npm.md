---
title: "Publish the Sidekiq port to npm"
status: blocked
updated: 2026-12-30
rfc: "0444-sidekiq"
cluster: null
packages: ["sidekiq"]
deps: ["sidekiq-parity-closeout-and-publish"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator decision: RFC 0409 open questions 1 and 2, use of the Sidekiq name and the LGPL legal review."
closed-reason: null
---

## Context

The port in RFC 0409 is finished in a private repository, and its `package.json` has
`"private": true`. The operator moved publishing out of that RFC on 2026-12-30, so that the RFC can
close on the engineering work.

RFC 0409's open questions 1 and 2 have to be answered first (operator, 2026-12-26):

1. **Name and trademark.** Whether the package and repository may use the name "Sidekiq". The LGPL
   covers the code, not the name. The RFC recommends asking Contributed Systems.
2. **Legal review of the LGPL split.** Someone qualified confirms the two rules, no Sidekiq code in
   trails and a one-way dependency, and the SPDX identifier to use.

sidekiq#16 checked with `pnpm pack` that the tarball holds the licence texts and the NOTICE.

## Ruling on the name (operator, 2027-01-01)

The package is published as `@blazetrails/trailcrew`. That answers question 1, so there is no need to ask Contributed Systems. Question 2 is still open.

What keeps Sidekiq's name:

- The Redis keys, and the Ruby class names stored in jobs. Sharing queues with Ruby Sidekiq depends on them.
- The licence files, the copyright notices and the NOTICE.
- A plain statement that the package is compatible with Sidekiq, and is not made or endorsed by Contributed Systems.

## Acceptance criteria

- [ ] USPTO trademark search is checked for "Trailcrew" and "Trail Crew" in software, and the result is in the PR. Stop and ask the operator if there is a conflict.
- [ ] The package, the repository, the `sidekiq` and `sidekiqmon` commands, and the Web UI's name and logo use Trailcrew. The PR lists the public API names that still say `Sidekiq`, such as `Sidekiq.configureServer`, for the operator to rule on.
- [ ] Ruby Sidekiq 8.1.8 and the renamed package still run each other's jobs: `pnpm test:interop` passes.
- [ ] The operator's answer to question 2 is recorded in RFC 0409's README.
- [ ] The package name, repository name and `license` field match those answers.
- [ ] `private` is removed and the package is published to npm. The published tarball contains `COPYING`, `COPYING.LESSER`, `LICENSE.txt` and `NOTICE`.
- [ ] A fresh app outside both repositories installs it from npm and runs one job.
- [ ] No package in the trails repository depends on it, and `trails new` does not offer it by default.
