---
title: "Launch: Campfire as a playground template, chatting peer to peer"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: surfaces
packages: ["examples", "website"]
deps: [campfire-system-tests, tab-action-cable-transport, share-a-running-app-view-peer-to-peer]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0262 ports Campfire (`basecamp/once-campfire` `v1.5.13`, MIT) faithfully,
with Action Cable and Turbo; `campfire-system-tests` is its last app story.
RFC 0270's `tab-action-cable-transport` runs Action Cable in a playground tab,
and `share-a-running-app-view-peer-to-peer` shares a tab's app view, Action
Cable included, over WebRTC with Cloudflare signaling and managed TURN. The
playground's templates live in `packages/website/playground/templates/`
(Bookshelf is one). Bar item 8 of this RFC.

## Acceptance criteria

- [ ] Campfire is a template in the playground's picker, built from the same
      source as `examples/campfire`, not a fork of it.
- [ ] It boots in a tab with a seeded account and one room; posting, Turbo
      Stream updates, typing indicators and presence work in a single tab and
      across two tabs.
- [ ] Shared peer to peer, a guest on another browser chats with the host in
      real time. A Playwright test covers it with two browser contexts.
- [ ] Web push is off in the playground (no push service or VAPID keys), and
      the template says so. No other Campfire feature is disabled.
- [ ] The template is listed per the RFC's Open question 4, crediting
      `basecamp/once-campfire` and its licence.
- [ ] Smoke-tested on Chromium, Firefox and WebKit through
      `launch-playground-three-browser-ci`'s runner.
