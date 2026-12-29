---
title: "ApplicationMailer.addDeliveryMethod needs a cast"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12011
claim: "2026-12-29T04:15:59Z"
assignee: "add-delivery-method-is-callable-on-a-subclass"
blocked-by: null
closed-reason: null
---

## Context

`packages/actionmailer/lib/base.ts:107` declares `static addDeliveryMethod: typeof
DeliveryMethodsClassMethods.addDeliveryMethod`, whose `this` is `DeliveryMethodsClass`
(`packages/actionmailer/lib/delivery-methods.ts:26`). An application's `ApplicationMailer` is not
assignable to it, so the call Rails documents, `ApplicationMailer.add_delivery_method :refused, klass`
(`vendor/rails/v8.1.4.1/actionmailer/lib/action_mailer/delivery_methods.rb:51`), needs a cast.
trailmap casts it in three tests: `test/jobs/application-job.test.ts:69`,
`test/controllers/mail-tests-controller.test.ts:59` and `test/jobs/stats-sync-job.test.ts`
(trailmap#300), each as

    const addDeliveryMethod = ApplicationMailer.addDeliveryMethod as (name: string, klass: unknown) => void;
    addDeliveryMethod.call(ApplicationMailer, "refused", class { … });

Expected shape: `ApplicationMailer.addDeliveryMethod("refused", klass)`.

## Acceptance criteria

- A subclass of `ActionMailer::Base` calls `addDeliveryMethod(symbol, klass, defaultOptions)` with no cast, and a type test holds it.
- trailmap's three casts can be dropped in a follow-up.
