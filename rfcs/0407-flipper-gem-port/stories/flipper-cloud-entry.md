---
title: "flipper: port Flipper::Cloud, its DSL and the webhook middleware"
status: in-progress
updated: 2027-01-01
rfc: "0407-flipper-gem-port"
cluster: flipper-cloud
packages: ["flipper"]
deps: ["flipper-cloud-configuration", "flipper-named-instances", "flipper-engine"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12187
claim: "2027-01-01T21:51:33Z"
assignee: "flipper-cloud-entry"
blocked-by: null
closed-reason: null
---

## Context

Turns on the Cloud branches left out of `NamedConfiguration` and the engine.
`Cloud::DSL` is a `SimpleDelegator`, which ruby-compat has. `Cloud.migrate`
and `Cloud.push` land in `flipper-cloud-migrate`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/cloud.rb` (76 lines)
- `lib/flipper-cloud.rb` (1 lines)
- `lib/flipper/cloud/dsl.rb` (33 lines)
- `lib/flipper/cloud/message_verifier.rb` (96 lines)
- `lib/flipper/cloud/middleware.rb` (68 lines)
- `lib/flipper/cloud/routes.rb` (36 lines)
- `spec/flipper/cloud/dsl_spec.rb` (90 lines, 5 examples)
- `spec/flipper/cloud/message_verifier_spec.rb` (110 lines, 11 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] Webhook signatures are compared in constant time and expire after
      `signature_tolerance`.
- [ ] The Cloud examples of `flipper_spec.rb`, `named_instances_spec.rb` and
      `test_help_spec.rb` ported and passing.
- [ ] The webhook route mounts only when both the token and the sync secret
      are set.
