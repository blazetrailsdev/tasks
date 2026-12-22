---
title: "devise_invitable: port Mailer, InvitationDelivery and InvitationDeliveryJob"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-controllers-mailer
packages: ["devise-invitable"]
deps: ["devise-invitable-models", "devise-invitable-engine-and-mapping"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11727
claim: "2026-12-22T21:09:17Z"
assignee: "devise-invitable-mailer-delivery-and-job"
blocked-by: null
closed-reason: null
---

## Context

`lib/devise_invitable/mailer.rb` (12), `invitation_delivery.rb` (114),
`invitation_delivery_job.rb` (15, an `ActiveJob::Base`). `deliver_later`
enqueues the job; `perform` is async per
`packages/activejob/CLAUDE.md` ("A job's `perform` and `enqueue` are async").

## Acceptance criteria

- [ ] All three ported; `invitation_instructions` renders through the devise
      mailer helpers.
- [ ] `test/mailers/invitation_mail_test.rb` (11), `parent_mailer_test.rb` (2)
      and `test/jobs/invitation_delivery_job_test.rb` (7) ported and passing.
