---
title: "Converge mail's fields, headers and parsers on 2.9.0"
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

This story clears the ledger rows for `lib/mail/field.rb`, `fields.rb`, `field_list.rb`, `header.rb`, `lib/mail/fields/**`, `lib/mail/elements/**` and `lib/mail/parsers/**`, and the test rows for `spec/mail/field_spec.rb`, `field_list_spec.rb`, `header_spec.rb`, `spec/mail/fields/**`, `spec/mail/elements/**` and `spec/mail/parsers/**`. Upstream changes: `field.rb` (+65/-35), `common_address_field.rb` (+9/-17), `content_type_field.rb`, the generated parsers, and one or two removed lines in most other field files. The dry run flagged `field.rb` `initialize` (`field_class_for`) and `header.rb` `has_mime_version?` (`has_field?("MIME-Version")`). These specs hold many of the bump's renamed tests.

## Acceptance criteria

- [ ] Every body named by a ledger row in these files is re-read against `vendor/mail/2.9.0`, converged and re-pinned with `body-pins.ts --pin <ruby-file>`; the port of what 2.9.0 removes is deleted.
- [ ] Every added, changed or moved test in these specs is ported or renamed to match, or recorded as not ported with its reason.
- [ ] No ledger row is left for these files, in `mail.json` or `mail.tests.json`, and no red is baselined.
- [ ] The `pnpm parity:api` and `pnpm parity:test` deltas for mail are in the PR body and non-negative.
