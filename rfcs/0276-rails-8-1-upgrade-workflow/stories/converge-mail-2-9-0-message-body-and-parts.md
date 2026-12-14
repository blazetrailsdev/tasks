---
title: "Converge mail's message, body and parts on 2.9.0, and every remaining row"
status: in-progress
updated: 2026-12-14
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: ["bump-mail-to-2-9-0"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11436
claim: "2026-12-14T15:43:39Z"
assignee: "converge-mail-2-9-0-fields-and-parsers"
blocked-by: null
closed-reason: null
---

## Context

Part of the split of `bump-mail-to-2-9-0` (RFC 0276 § 3). mail goes `2.8.1` → `2.9.0`, commit `490fe219712829ce763fd46eea7fbd3d4eaa102d`, in the "Does not fit" shape of trails `vendor/README.md`, "Minor and patch bumps": pin floor, ledgered flip, burn-down, close.

This story clears every mail ledger row that `converge-mail-2-9-0-network-delivery` and `converge-mail-2-9-0-fields-and-parsers` do not name: `lib/mail.rb`, `mail.rb`, `message.rb`, `body.rb`, `part.rb`, `attachments_list.rb`, `utilities.rb`, `encodings`, `multibyte`, and their specs. Upstream changes: `mail.rb` (+32/-27), `body.rb` (+28/-28), `message.rb` (+23/-20), `part.rb` (+19/-19), `utilities.rb` (+11/-7). The dry run flagged `message.rb` `convert_to_multipart` (`new` arguments). The larger spec changes are `mail_spec.rb` (+45/-4), `message_spec.rb` (+34/-16), `attachments_list_spec.rb` (+23/-5) and `multipart_report_spec.rb` (+20/-20).

## Acceptance criteria

- [ ] Every body named by a ledger row in these files is re-read against `vendor/mail/2.9.0`, converged and re-pinned with `body-pins.ts --pin <ruby-file>`; the port of what 2.9.0 removes is deleted.
- [ ] Every added, changed or moved test in these specs is ported or renamed to match, or recorded as not ported with its reason.
- [ ] No ledger row is left for these files, in `mail.json` or `mail.tests.json`, and no red is baselined.
- [ ] The `pnpm parity:api` and `pnpm parity:test` deltas for mail are in the PR body and non-negative.
