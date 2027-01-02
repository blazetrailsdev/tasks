---
title: "devise-gallery: test an accepted invitation that is finished with a security key"
status: draft
updated: 2027-01-02
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`examples/devise-gallery/test/integration/everything.test.ts:513-527`: for an invitation with the state `key`, the test creates a credential with the made-up values `external_id: "x", public_key: "x"`. So it can check only that accepting the invitation leads to the second step, never that the key finishes it. The test "asks for a key after this first step" leaves the invitation out, while the one for codes includes it.

The made-up key is there because the `addSecurityKey` helper needs somebody signed in, and an invited account cannot sign in before it accepts.

The code under test is `examples/devise-gallery/config/second-step.ts` and `config/initializers/everything.ts`, where the gem's strategy `webauthnTwoFactorAuthenticatable` checks the key. Accepting changes the password, and the half-finished sign-in's mark depends on the password (`SecondStep.mark`), so this way in is worth a full test.

Left over from trails#12217.

## Acceptance criteria

- The invited account in `everything.test.ts` has a credential made by the test's `FakeClient`, with a real public key and ID.
- "asks for a key after this first step" covers the invitation too: accepting it leads to the second step with nobody signed in, and the key then signs the account in.
- The made-up `external_id: "x"` credential is gone from the file.
