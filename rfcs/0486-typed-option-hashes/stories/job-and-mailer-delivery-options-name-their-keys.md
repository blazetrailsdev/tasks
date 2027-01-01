---
title: "enqueue, retryJob and deliverLater share Active Job's SetOptions"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: other-packages
packages: ["activejob", "actionmailer"]
deps: ["form-field-helpers-type-their-options"]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

`SetOptions` (`packages/activejob/lib/core.ts:22`) names `wait`, `waitUntil`, `queue` and `priority`, each `unknown`. The methods that pass their hash to `set` do not use it: `enqueue` (`enqueuing.ts:71`), `retryJob` (`exceptions.ts:150`), `ConfiguredJob.new` (`configured-job.ts:17`), and Action Mailer's `deliverLater` and `deliverLaterBang` (`packages/actionmailer/lib/message-delivery.ts:75,79`).

In `vendor/rails/v8.1.4.1/activejob/lib/active_job/core.rb`, `set` reads those four keys and drops the rest. `wait` must answer `seconds`, and `priority` is converted with `to_i`. `retry_job` also reads `error` (`exceptions.rb:158`). `deliver_later` passes its hash to `set` unchanged (`actionmailer/lib/action_mailer/message_delivery.rb`).

## Acceptance criteria

- The five take `SetOptions`, with `error` added for `retryJob`. Action Mailer imports the type from Active Job.
- `SetOptions` gives each key the types Ruby accepts in place of `unknown`. `wait` takes a number or a `Duration`. `queue` takes a string.
- `SetOptions` is open or closed as RFC question 1 settles it. It is closed today.
- `packages/activejob/dx-tests/readme.test-d.ts` and `packages/actionmailer/dx-tests/readme.test-d.ts` each cover a delayed call and `wait: "soon"` rejected.
- No run-time change.
