---
title: "actionmailbox postmark ingress test intermittently raises secret_key_base must be a String"
status: in-progress
updated: 2026-12-05
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11165
claim: "2026-12-05T19:09:25Z"
assignee: "actionmailbox-postmark-ingress-secret-key-base-flake"
blocked-by: null
closed-reason: null
---

## Context

Seen once on trails#10990 (run 46774054673, job "Active Record SQLite Tests (1)", head
`c178a0ff0d`); the rerun of the same job passed and the file passes locally (7/7).

`packages/actionmailbox/test/controllers/ingresses/postmark/inbound-emails-controller.test.ts`
failed with

```text
ArgumentError: `secret_key_base` for test environment must be a type of String`
 ❯ Proxy.set secretKeyBase packages/trailties/lib/application/configuration.ts:515:13
 ❯ Proxy.get secretKeyBase packages/trailties/lib/application/configuration.ts:500:14
 ❯ Dummy.secretKeyBase packages/trailties/lib/application.ts:422:24
 ❯ packages/trailties/lib/application.ts:436:45
 ❯ MessageVerifiers.build packages/activesupport/lib/message-verifiers.ts:9:7
 ❯ packages/activesupport/lib/messages/rotation-coordinator.ts:134:30
```

The PR's diff (msgpack, activerecord association writers, fixture tests, docs) does not
touch that path. `activestorage-proxy-controller-secret-key-base-flake` records the same
raise from an activestorage test, so the cause is probably shared: the getter at
`configuration.ts:500` writes a non-String it read from somewhere another test file in
the shard left behind (Rails' reader is
`vendor/rails/v8.0.5.2/railties/lib/rails/application/configuration.rb`'s
`secret_key_base` / `secret_key_base=`, which raises this `ArgumentError` for a
non-String).

## Acceptance criteria

- [ ] The value that reaches `secretKeyBase=` on the failing run is identified (which
      source the getter read, and which test leaves it non-String).
- [ ] The leak is fixed at its source, or the two stories are merged if it is one cause.
- [ ] The postmark ingress test passes 20 consecutive runs in the AR SQLite shard order.
