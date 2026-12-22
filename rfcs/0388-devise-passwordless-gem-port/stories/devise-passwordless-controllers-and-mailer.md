---
title: "devise-passwordless: port MagicLinksController, Passwordless::SessionsController and Passwordless::Mailer"
status: in-progress
updated: 2026-12-22
rfc: "0388-devise-passwordless-gem-port"
cluster: passwordless-web
packages: ["devise-passwordless"]
deps: ["devise-passwordless-model-strategy-and-hook", "devise-passwordless-engine-and-routing"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11721
claim: "2026-12-22T16:34:50Z"
assignee: "devise-passwordless-f72a"
blocked-by: null
closed-reason: null
---

## Context

`app/controllers/devise/magic_links_controller.rb` (31),
`app/controllers/devise/passwordless/sessions_controller.rb` (53),
`app/mailers/devise/passwordless/mailer.rb` (16). The mailer's
`magic_link` template is the one the install generator writes.

## Acceptance criteria

- [ ] All three ported at their Rails names; `SessionsController#create` sends
      the link and redirects to `after_magic_link_sent_path_for`.
