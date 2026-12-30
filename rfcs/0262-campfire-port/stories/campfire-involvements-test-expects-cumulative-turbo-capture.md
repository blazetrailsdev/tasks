---
title: "Campfire's involvements broadcast test expects turbo-rails' pre-2.0.17 cumulative capture"
status: blocked
updated: 2026-12-30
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
blocked-by: "Needs an operator go-ahead, target version and scope for a Campfire upgrade from v1.5.13. The 2026-12-16 decision (stay on turbo-rails v2.0.23; keep it.skip until a Campfire release targets 2.0.17+ with count: 1, then vendor it and un-skip) has its release: v1.7.0 has turbo-rails 2.0.23 and count: 1, and so does v1.11.0 (2026-12-24, the latest as of 2026-12-30). But vendoring either also brings the features added since v1.5.13 (v1.6.0 and v1.7.0 alone: password reset, custom emoji, voice notes, Slack/Discord import; v1.5.13...v1.11.0 is 501 commits), and the chat unit is held by the parity gates, so it is far more than this story's est-loc 40."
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
