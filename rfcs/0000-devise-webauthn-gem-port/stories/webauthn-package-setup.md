---
title: "Scaffold `@blazetrails/webauthn`: pin, enrolment, errors and test helper"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-foundations
packages:
  - webauthn
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

webauthn 3.5.2 is pinned at `8a2b1d8229d8d1243922ce8cebfd9604145d8df7`. No trails package or vendored
source exists for it. The RFC's survey read its spec suite but did not run it.

RFC sections: § 1, § 4 and § 5.

## Acceptance criteria

- [ ] `vendor/sources.ts` pins the tag and SHA, and `NOTICE` carries the MIT licence.
- [ ] The package is enrolled in `namespaces.ts`, its `parity.config.ts` and CI, and `pnpm guards` passes.
- [ ] The package has no npm runtime dependency. `@simplewebauthn/server` is a dev dependency, used only by the cross-check tests.
- [ ] `attestation_statement/android_safetynet.rb` is listed under `unportedFiles` in `parity.config.ts`, with the reason from the RFC's Non-goals, and `safety_net_attestation` is not vendored.
- [ ] Upstream's own suite is run once at the pin, and the PR body gives its example count and any failures.
- [ ] `WebAuthn::Error` and `VerificationError` exist, `spec/support/seeds.rb` and the parts of `spec/spec_helper.rb` that need no other class are ported, and package size is recorded.
