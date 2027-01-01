---
title: "Publish the Sidekiq port to npm"
status: blocked
updated: 2027-01-01
rfc: "0444-sidekiq"
cluster: null
packages: ["sidekiq"]
deps: ["sidekiq-parity-closeout-and-publish", "sidekiq-package-is-renamed-trailcrew"]
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: "On hold by the operator, 2027-01-01: the rename to @blazetrails/trailcrew (sidekiq-package-is-renamed-trailcrew) is on hold, and publishing waits for it. The name and licence questions are answered in RFC 0409 (tasks#504)."
closed-reason: null
---

## Context

The port in RFC 0409 is finished in a private repository, and its `package.json` has
`"private": true`. The operator moved publishing out of that RFC on 2026-12-30, so that the RFC can
close on the engineering work.

RFC 0409's open questions 1 and 2 had to be answered first (operator, 2026-12-26). Both now are; see the rulings below.

1. **Name and trademark.** Whether the package and repository may use the name "Sidekiq". The LGPL
   covers the code, not the name. The RFC recommends asking Contributed Systems.
2. **Legal review of the LGPL split.** Someone qualified confirms the two rules, no Sidekiq code in
   trails and a one-way dependency, and the SPDX identifier to use.

sidekiq#16 checked with `pnpm pack` that the tarball holds the licence texts and the NOTICE.

## Rulings (operator, 2027-01-01)

The package is published as `@blazetrails/trailcrew`. That answers question 1, so there is no need to ask Contributed Systems. `sidekiq-package-is-renamed-trailcrew` renames the package, its commands and its Web UI, and says what keeps Sidekiq's name.

The licence split and `LGPL-3.0-only` are accepted without a lawyer's review. That answers question 2.

## Acceptance criteria

- [ ] The repository is renamed `blazetrailsdev/trailcrew`, and `package.json`'s `repository` matches. The PR lists what still uses the old name: trailmap's fleet lists, ringo's maps, and the `sidekiq#N` references in this tracker. Each is changed, or shown to work through GitHub's redirect.
- [ ] The operator has ruled on the public code names that still say `Sidekiq`, and the ruling is carried out.
- [ ] `private` is removed and the package is published to npm. The published tarball contains `COPYING`, `COPYING.LESSER`, `LICENSE.txt` and `NOTICE`.
- [ ] A fresh app outside both repositories installs it from npm and runs one job.
- [ ] No package in the trails repository depends on it, and `trails new` does not offer it by default.
