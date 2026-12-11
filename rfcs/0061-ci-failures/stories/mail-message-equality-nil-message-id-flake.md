---
title: "mail-message-equality-nil-message-id-flake"
status: done
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11355
claim: "2026-12-11T15:58:01Z"
assignee: "ar-shard2-oom-reconnect-recursion-burst"
blocked-by: null
closed-reason: null
---

## Context

Intermittent red in CI Unit Tests (2) on trails#11281 (commit fc64a750a5, run 48186685957, job 147904654057), a PR that touches only `.github/workflows/ci.yml`, `scripts/ci/pr-scope.sh` and two guard tests, and no mail code:

`packages/mail/test/message.test.ts:1751` — `should ignore the message id value if other has a nil message id` (`vendor/mail/2.8.1/spec/mail/message_spec.rb:1730`). The failing assertion is `expect(m1).toEqualRuby(m2)`; the two `expect`s before it passed.

`Message#equals` (`packages/mail/lib/message.ts:211-223`) is a line-for-line port of `Mail::Message#==` (`vendor/mail/2.8.1/lib/mail/message.rb:373-382`): with one message id missing it dups both sides, sets `<temp@test>` on each and compares `encoded()`. Neither message in this test carries a `Date:` header, so each `encoded()` adds its own (`add_required_fields`). Unverified hypothesis: the two `encoded()` calls straddled a second boundary, so the generated `Date:` lines differ. The sibling tests in the same `describe` (`message.test.ts:1700-1752`) build their messages the same way and share the exposure. The CI annotation prints both whole `Message` objects but is truncated before the differing field, so the differing header was not observed.

Prior art: `mail-message-yaml-deserialize-flake` (done, trails#10371) fixed a different test in the same file; this one is not covered by it.

## Acceptance criteria

- Reproduce the failure and name the nondeterministic input (confirm or reject the `Date:` hypothesis, e.g. by running the test with the clock advanced between the two `encoded()` calls).
- Fix the root cause without a retry and without renaming the test or changing `Message#equals` away from the gem's body. If the cause is the clock, hold time still for the equality tests in that `describe`, as the gem's spec suite does where it depends on `Time.now`.
- Sweep the other equality tests in that `describe` for the same exposure and fix them in the same PR.
- The test passes 50 consecutive local runs.
