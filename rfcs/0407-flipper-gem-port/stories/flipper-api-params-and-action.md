---
title: "flipper: port the API entry, JsonParams, ParameterParsing and Action"
status: blocked
updated: 2026-12-31
rfc: "0407-flipper-gem-port"
cluster: flipper-api
packages: ["flipper"]
deps: ["flipper-middleware"]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: "2026-12-31T02:59:53Z"
assignee: "flipper-api-params-and-action"
blocked-by: "operator decision: waive the 1000 LOC PR ceiling for this story, or split it. The port is written (about 1470 changed lines, not 600; its 22 tests passed, parity gates not run) and is committed only on the local, unpushed trails branch flipper-api-params-and-action-wip (f1c2284e0b). Rebase that branch on main rather than porting again, and drop its constants.dalli and constants.flipper-setup-generator generated files, which trails#12107 already landed."
closed-reason: null
---

## Context

RFC § Design 9. `halt` is `throw :halt`; ruby-compat has `catch` / `throw`.
The middleware registers the actions as they land.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/api.rb` (31 lines)
- `lib/flipper/api/action.rb` (308 lines)
- `lib/flipper/api/action_collection.rb` (20 lines)
- `lib/flipper/api/error.rb` (10 lines)
- `lib/flipper/api/error_response.rb` (38 lines)
- `lib/flipper/api/json_params.rb` (184 lines)
- `lib/flipper/api/middleware.rb` (50 lines)
- `lib/flipper/api/parameter_parsing.rb` (150 lines)
- `lib/flipper-api.rb` (1 lines)

The spec helpers of `spec/support/spec_helpers.rb` that need the API are not in
`packages/flipper/test/support/spec-helpers.ts` yet (trails PR 12051): `build_api`,
`json_response`, `raw_api_get`, `call_without_rack_input`, `call_app`,
`api_error_code_reference_url` and the `api_*_response` helpers (`:22-96`).

## Acceptance criteria

- [ ] The spec helpers listed above ported.
- [ ] Every file above ported.
- [ ] Bodies over 1 MiB, unsupported content encodings and mismatched
      parameter shapes answer `request_invalid`.

## Ruling (operator, 2027-01-01)

The 1000 LOC PR ceiling is waived for this story. It lands as one PR, from the local trails branch `flipper-api-params-and-action-wip` (`f1c2284e0b`) rebased on main. Drop its `constants.dalli` and `constants.flipper-setup-generator` generated files, which trails#12107 landed.
