---
title: "Writebook is the first adopter of @blazetrails/app-parity"
status: draft
updated: 2026-11-29
rfc: "0263-app-parity-for-rails-apps"
cluster: adopters
packages: [app-parity]
deps:
  - report-and-floors
  - writebook-enroll-in-parity-api
  - writebook-parity-app-in-ci
deps-rfc: [0142-trailties-surfaced-deviations]
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Writebook already has `parity:app` (trails#10907) and two pending 0142 stories: `writebook-enroll-in-parity-api` and `writebook-parity-app-in-ci`. It is the acceptance case for this RFC.

## Acceptance criteria

- [ ] `examples/electron-writebook/parity.config.ts` points at `vendor/writebook/v1.2.9` and enables `api`, `tests`, `models`, `schema`, `deps`.
- [ ] `pnpm parity:app writebook` becomes a thin alias for `trails-parity --config examples/electron-writebook/parity.config.ts`; the `APPS` constant is deleted.
- [ ] The CI step from `0142-trailties-surfaced-deviations/writebook-parity-app-in-ci` uses the package's floors (land that story against the package, or update its step here if it merged first).
- [ ] It runs in the CI job that populates `vendor/` (the Rails API/Test Comparison job), not Unit Tests; that job installs Ruby ≥ 3.3 with `prism` (add the setup step if missing), so all five surfaces run there.
- [ ] Every new models/schema mismatch is converged or filed as a story; none is floored away.
