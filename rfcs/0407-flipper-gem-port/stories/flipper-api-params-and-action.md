---
title: "flipper: port the API entry, JsonParams, ParameterParsing and Action"
status: in-progress
updated: 2027-01-02
rfc: "0407-flipper-gem-port"
cluster: flipper-api
packages: ["flipper"]
deps: ["flipper-middleware"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12204
claim: "2027-01-02T02:09:54Z"
assignee: "flipper-api-params-and-action"
blocked-by: null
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

## Ruling (operator, 2027-01-02)

Asked whether the waiver covers all of trails#12204, about 3,390 changed lines against the 2,000 LOC ceiling, the operator answered from the ringo dashboard: "Yes, ship all four". The waiver covers the other three stories in that PR: `flipper-cloud-configuration-specs`, `flipper-cloud-engine-specs` and `flipper-cloud-memory-reads-specs`.

## Ruling (operator, 2027-01-02): package size in trails#12204

Asked "Do you want me to apply both patches to #12204, so package size stops failing CI and only gives a warning at release?", the operator answered: "yes, apply both patches and push once". From trails#12204, `scripts/package-size/measure.ts` checks in CI only that no database driver loads with `Base`. The release workflow runs it with `--sizes`, which warns above 25% of a row (`TOLERANCE` 0.25) and never fails. The change is unrelated to Flipper and rides in that PR because open PRs kept conflicting on the same `baseline.json` rows.
