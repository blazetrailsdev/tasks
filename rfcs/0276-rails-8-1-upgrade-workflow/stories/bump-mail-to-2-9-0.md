---
title: "bump-mail-to-2-9-0"
status: ready
updated: 2026-12-12
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps:
  - pin-mail-2-8-1-floor-before-the-bump
deps-rfc: []
est-loc: 900
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves mail to 2.9.0; trails pins `2.8.1` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `2.9.0`, commit `490fe219712829ce763fd46eea7fbd3d4eaa102d` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/mail/bump-ledger/reports/mail-2.8.1-2.9.0.2026-12-12.json`.
- Compared Ruby: 85 files, +487/-476. Pins: 0 DRIFT, 0 STALE. Methods matched: 1287/1287 to 1278/1282.
- Tests: 17 added, 19 removed, 4 changed, 457 moved.
- Gates red at the target: Call-mismatches ratchet, Call-argument ratchet, Class-path table gate, Test comparison, Assertion-mismatch ratchet. Still red with the ledger seeded: Call-mismatches ratchet, Call-argument ratchet.

The 457 moved tests are renamed or re-nested `describe`s. New reds: `field.rb` `initialize` (`field_class_for`), `imap.rb` `find` (`sort`), `header.rb` `has_mime_version?` (`has_field?("MIME-Version")`), `message.rb` `convert_to_multipart` (`new` arguments), `sendmail.rb` `initialize` (call skeleton). The `@missingRailsCall include?` tag on `smtp.ts` `buildSmtpSession` goes stale and is deleted.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `2.8.1` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source mail`.
- [ ] `vendor/sources.ts` pins `2.9.0`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for mail are in the PR body and non-negative.
