---
title: "CI labels call the Base driver check a package-size check"
status: draft
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#12204 made `scripts/package-size/measure.ts` check in CI only that no database driver loads with `Base`; sizes are compared only with `--sizes`, in the release workflow. Two labels still describe a size check:

- `.github/workflows/ci.yml:252`, the comment "RFC 0100: package-size / bundle-size budget (~30s on the build above)".
- `packages/parity/lib/changed.ts:235`, the step label `script("package size", "scripts/package-size/measure.ts")`.

Found in review of trails#12204. This is CI wording, not a Rails deviation: there is no Rails counterpart.

## Acceptance criteria

- [ ] The `ci.yml` comment says the step checks that no database driver loads with `Base`.
- [ ] The `changed.ts` label names the driver check, and `packages/parity/test/changed.test.ts` passes.
