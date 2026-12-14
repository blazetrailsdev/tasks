---
title: "bump-mail-to-2-9-0"
status: done
updated: 2026-12-14
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps:
  - pin-mail-2-8-1-floor-before-the-bump
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11422
claim: "2026-12-14T01:41:09Z"
assignee: "bump-fugit-to-1-12-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves mail to 2.9.0; trails pins `2.8.1` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version, and then asked for this bump to be split into smaller stories.

- Target: tag `2.9.0`, commit `490fe219712829ce763fd46eea7fbd3d4eaa102d` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/mail/bump-ledger/reports/mail-2.8.1-2.9.0.2026-12-12.json`, made before the pin floor; `pin-mail-2-8-1-floor-before-the-bump` re-runs it.
- Compared Ruby: 85 files, +487/-476. Methods matched: 1287/1287 to 1278/1282. Changed methods without a pin: 46.
- Tests: 17 added, 19 removed, 4 changed, 457 moved (renamed or re-nested `describe`s).
- Gates red at the target: Call-mismatches ratchet, Call-argument ratchet, Class-path table gate, Test comparison, Assertion-mismatch ratchet. Still red with the ledger seeded: Call-mismatches ratchet, Call-argument ratchet.

New call reds in that run: `field.rb` `initialize`, `imap.rb` `find`, `header.rb` `has_mime_version?`, `message.rb` `convert_to_multipart`, `sendmail.rb` `initialize`. With the floor in place a changed body among them seeds a `drift` row. The `@missingRailsCall include?` tag on `smtp.ts` `buildSmtpSession` goes stale.

Shape: this story is the flip PR only, with a seeded ledger (`vendor/README.md`, "Minor and patch bumps", "Does not fit"; "The runbook", step 4). The ports converge in the burn-down stories:

- `converge-mail-2-9-0-network-delivery`
- `converge-mail-2-9-0-fields-and-parsers`
- `converge-mail-2-9-0-message-body-and-parts`, which takes every row the other two do not name

Those three replace step 6's generated stories; do not file `pnpm parity:bump:stories` output as well. `close-out-the-mail-2-9-0-bump` deletes the ledger.

## Acceptance criteria

- [ ] `vendor/sources.ts` pins `2.9.0`, the lockfile records the SHA above, and the rest of the runbook's step 4 is done (`vendor:mirrors`, `parity.config.ts` versions, regenerated artifacts, `parity:api:inlined:fix`).
- [ ] `vendor/mail/bump-ledger/mail.json` and `mail.tests.json` are seeded mechanically from the dry run, and each row names the burn-down story that owns its file.
- [ ] The `vendor:recite --check` output is saved under `vendor/mail/bump-ledger/reports/`, and `pnpm vendor:recite` is its own commit.
- [ ] Every gate is green. A red on a unit the ledger does not hold is fixed in the port here, not baselined.
- [ ] The `pnpm parity:api` and `pnpm parity:test` deltas for mail are in the PR body.
