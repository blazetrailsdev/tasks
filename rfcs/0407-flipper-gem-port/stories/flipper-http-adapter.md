---
title: "flipper: port the Http adapter and client"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-adapters
packages: ["flipper"]
deps: ["flipper-shared-adapter-tests", "ruby-compat-gaps-for-flipper"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#12086
claim: "2026-12-30T20:48:32Z"
assignee: "flipper-http-adapter"
blocked-by: null
closed-reason: null
---

## Context

On ruby-compat's `Net::HTTP`. The specs stub requests with WebMock; follow
`stubRequest` in `packages/actionmailbox/test/unit/relayer.test.ts`. RFC Open
question 5 decides the `client-language` headers.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/adapters/http.rb` (255 lines)
- `lib/flipper/adapters/http/client.rb` (146 lines)
- `lib/flipper/adapters/http/error.rb` (32 lines)
- `lib/flipper/adapters/http/redacted_debug_output.rb` (70 lines)
- `spec/flipper/adapters/http/client_spec.rb` (83 lines, 14 examples)
- `spec/flipper/adapters/http/redacted_debug_output_spec.rb` (97 lines, 13 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] Tokens and basic-auth passwords never reach `debug_output`.
- [ ] `client-language` and `client-language-version` follow the ruling on RFC
      Open question 5 (recommended: `typescript` and the Node version).
