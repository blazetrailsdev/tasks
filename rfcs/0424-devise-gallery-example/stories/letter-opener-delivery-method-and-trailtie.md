---
title: "letter-opener: port DeliveryMethod, the trailtie, the rake task, and write the README"
status: in-progress
updated: 2026-12-25
rfc: "0424-devise-gallery-example"
cluster: letter-opener
packages: ["letter-opener"]
deps: ["letter-opener-launchy-over-npm-open", "letter-opener-message-and-templates"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11845
claim: "2026-12-25T04:44:48Z"
assignee: "letter-opener-delivery-method-and-trailtie"
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 4.
`lib/letter_opener/delivery_method.rb` (40 lines), `railtie.rb` (16) and
`tasks/letter_opener.rake`, with `spec/letter_opener/delivery_method_spec.rb` (37
examples). `addDeliveryMethod` is at `packages/actionmailer/lib/delivery-methods.ts:27`,
which reads settings from `<name>Settings`.

## Acceptance criteria

- [ ] All 37 examples pass.
- [ ] `config.actionMailer.deliveryMethod = "letterOpener"` works in an app that lists the
      package in `package.json`, with no other setup.
- [ ] Settings in `config.actionMailer.letterOpenerSettings` reach the delivery method. A
      test covers it.
- [ ] `bin/trails tmp:letter-opener` empties the directory, and `tmp:clear` runs it.
- [ ] The README covers setup, `configure`, `LAUNCHY_DRY_RUN`, and running on a machine
      with no browser.
- [ ] `parity:api` is 100% and `parity:test` is 70 of 70.
