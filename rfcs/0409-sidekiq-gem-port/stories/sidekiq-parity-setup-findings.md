---
title: "File what the setup taught us about parity, and fix what blocks the port"
status: blocked
updated: 2026-12-27
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-setup
packages: [sidekiq]
deps: [sidekiq-ci-workflow]
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: "2026-12-27T20:58:06Z"
assignee: "sidekiq-load-benchmark"
blocked-by: "Findings are filed and the questions answered in sidekiq#7. Still needs, from trails: parity-api-credits-generated-members-of-a-plain-object-module, include-and-extend-from-ruby-compat-are-recorded, call-args-padding-resolves-a-callee-in-an-installed-package and parity-readme-covers-what-the-first-outside-port-needed merged, a trails release, the version bump here, and trails' own hook timings."
closed-reason: null
---

## Context

This is the first real use of parity outside trails, and one purpose of the separate repository is to improve it (operator, 2026-12-22). Findings are cheapest to act on now, before about 18,000 lines depend on the setup, so the first port story depends on this one.

## Acceptance criteria

- [ ] Each finding is a concrete story in the `parity` backlog RFC, with a reproduction that contains no Sidekiq code. "Look into X" is not a story.
- [ ] These questions are answered in the PR, each with a number or a story id: what had to be copied from trails; which config rows were needed only because an engine default assumes trails; which gates report nothing or a wrong count here; how long the pre-commit hook, the pre-push hook and the CI job take beside trails' for a package of similar size.
- [ ] Each finding that would make this port's numbers wrong is fixed in trails and released, and the version here is bumped, before this story is done.
- [ ] The "using parity in another repository" section of parity's README is corrected by a trails PR where it was wrong or incomplete.
