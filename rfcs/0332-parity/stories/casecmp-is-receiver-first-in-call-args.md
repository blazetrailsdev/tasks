---
title: "parity: read casecmp as receiver-first and drop its four receipts"
status: draft
updated: 2026-12-27
rfc: "0332-parity"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`casecmp(str, other)` from `@blazetrails/ruby-compat/string/case-mapping` is `String#casecmp` with the receiver spelled as argument 1, the shape `RECEIVER_AS_FIRST_ARG` (`packages/parity/lib/api-compare/receiver-as-first-arg.ts`) exists for. trails#11944 added `"casecmp?"` to that table and dropped redis's two receipts. `"casecmp"` is still missing, so four sites carry `@missingRailsArgs casecmp — PERMANENT`:

- `packages/mail/lib/field.ts:342` (`vendor/mail/2.9.0/lib/mail/field.rb:251`)
- `packages/mail/lib/fields/common-field.ts:83` (`vendor/mail/2.9.0/lib/mail/fields/common_field.rb:63`)
- `packages/oauth2/lib/client.ts:523`
- `packages/omniauth/lib/strategy/paths.ts:49` (`on_path?`; the gem's other `casecmp` call is `vendor/omniauth/v2.4.2/lib/omniauth/strategy/paths.rb:22`)

## Acceptance criteria

- `"casecmp"` is in `RECEIVER_AS_FIRST_ARG`.
- The four `@missingRailsArgs casecmp` receipts are deleted.
- `pnpm parity:api:calls:args` and `pnpm parity:api:receipts` pass with no new baseline row.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

`casecmp` is still missing from `RECEIVER_AS_FIRST_ARG`, and the four receipts are still there.

Left out of the RFC "Parity checks give right answers" to make room for stories that active RFCs wait for.
