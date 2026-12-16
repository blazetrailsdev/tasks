---
title: "Campfire's involvements broadcast test expects turbo-rails' pre-2.0.17 cumulative capture"
status: blocked
updated: 2026-12-16
rfc: "0262-campfire-port"
cluster: campfire-app
packages: ["turbo"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-12T13:37:56Z"
assignee: "addressable-uri-idna-normalize-origin-and-equality"
blocked-by: "Operator decided 2026-12-16: the Campfire port stays on turbo-rails v2.0.23 (no vendoring of 30cd8fcc). Test stays it.skip until upstream Campfire ships a version whose involvements test targets turbo-rails 2.0.17+ (count: 1); then vendor that Campfire release and un-skip with the Rails body unchanged."
closed-reason: null
---

## Context

`Rooms::InvolvementsControllerTest` "update involvement sends turbo update when becoming
visible and when going invisible"
(`vendor/campfire/v1.5.13/test/controllers/rooms/involvements_controller_test.rb:12-28`)
asserts `count: 2` on the second `assert_turbo_stream_broadcasts` block. Campfire's
Gemfile.lock pins turbo-rails from git at 2.0.16 (revision 30cd8fcc), whose
`capture_turbo_stream_broadcasts` runs `block&.call` and then reads every broadcast on the
stream, so the first block's `remove` is counted again. trails ports the vendored
`vendor/turbo-rails/v2.0.23/lib/turbo/broadcastable/test_helper.rb:157-171`, which captures
only the block's new broadcasts (`new_broadcasts_from`), so the same controller produces 1.

The test is parked as `it.skip` in
`examples/campfire/test/controllers/rooms/involvements-controller.test.ts`.

## Acceptance criteria

- Decide which turbo-rails the Campfire port mirrors: vendor Campfire's pinned revision, or
  take Campfire's later upstream test once it targets 2.0.17+.
- Un-skip the test, with the Rails body unchanged, and it passes.
