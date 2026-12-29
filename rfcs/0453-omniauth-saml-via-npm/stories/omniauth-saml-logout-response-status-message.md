---
title: "omniauth-saml sends a StatusMessage in a LogoutResponse, as ruby-saml does"
status: done
updated: 2026-12-29
rfc: "0453-omniauth-saml-via-npm"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12021
claim: "2026-12-29T16:02:28Z"
assignee: "omniauth-saml-logout-response-status-message"
blocked-by: null
closed-reason: null
---

## Context

A LogoutResponse sent by `@blazetrails/omniauth-saml` has no `StatusMessage`, and
passing `logoutMessage` raises
(`packages/omniauth-saml/lib/ruby-saml/slo-logoutresponse.ts`, `create`).
ruby-saml always writes one, "Successfully Signed Out" unless the caller passes a
message (`vendor/ruby-saml/v1.18.1/lib/onelogin/ruby-saml/slo_logoutresponse.rb:144-147`).
Shipped in trails#11975 and listed in the package README.

node-saml 5.2.0 builds the XML in `_generateLogoutResponse` (`lib/saml.js:604`),
which has no option for a message. It is declared on the public class
(`lib/saml.d.ts:18`), and `getLogoutResponseUrlAsync` calls it before
`_requestToUrlAsync` deflates and signs the result. A subclass in
`packages/omniauth-saml/lib/ruby-saml/node-saml.ts` can therefore add the element
before the signature is made.

## Acceptance criteria

- [ ] A LogoutResponse carries `samlp:StatusMessage` after `samlp:StatusCode`,
      with "Successfully Signed Out" by default and `logoutMessage` when given.
- [ ] The message is escaped, the result matches the protocol schema, and a signed
      URL still verifies. Tests cover the default, a given message and signing.
- [ ] The README's `StatusMessage` line and the `ArgumentError` are gone.
