---
title: "Publish the Sidekiq port to npm"
status: blocked
updated: 2027-01-01
rfc: "0444-sidekiq"
cluster: null
packages: ["sidekiq"]
deps: ["sidekiq-parity-closeout-and-publish"]
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Ruled by the operator 2027-01-01: publish as @blazetrails/trailcrew, and the LGPL split is accepted without a lawyer's review. Waits only for tasks#504 to merge, which records both; then status-set it to ready. Its deps hold it until the rename lands."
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

## Acceptance criteria

- [ ] The operator's answers to both questions are recorded in RFC 0409's README.
- [ ] The package name, repository name and `license` field match those answers.
- [ ] `private` is removed and the package is published to npm. The published tarball contains `COPYING`, `COPYING.LESSER`, `LICENSE.txt` and `NOTICE`.
- [ ] A fresh app outside both repositories installs it from npm and runs one job.
- [ ] No package in the trails repository depends on it, and `trails new` does not offer it by default.
