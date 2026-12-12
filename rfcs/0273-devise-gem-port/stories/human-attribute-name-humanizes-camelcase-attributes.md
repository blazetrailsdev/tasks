---
title: "human-attribute-name-humanizes-camelcase-attributes"
status: in-progress
updated: 2026-12-12
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11371
claim: "2026-12-12T02:07:26Z"
assignee: "devise-integration-confirmable-recoverable-registerable-test"
blocked-by: null
closed-reason: null
---

## Context

`ActiveModel::Translation#human_attribute_name`
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/translation.rb`) falls back to
`attribute.humanize`. trails spells virtual attributes in camelCase (devise's
`passwordConfirmation`, `currentPassword`, `rememberMe`;
`packages/devise/lib/parameter-sanitizer.ts:21-23`), and
`packages/activemodel/lib/translation.ts:33` humanizes the camelCase name as it is, so
`humanAttributeName("passwordConfirmation")` is "Passwordconfirmation" where Rails'
`human_attribute_name(:password_confirmation)` is "Password confirmation". Every
`FormBuilder#label` over such an attribute renders the run-together text: devise's
`registrations/new.html.tse`, `registrations/edit.html.tse` and `sessions/new.html.tse`
(trails#11341) label "Passwordconfirmation", "Currentpassword" and "Rememberme".

## Acceptance criteria

- `humanAttributeName` of a camelCase attribute answers what Rails answers for its
  snake_case spelling ("Password confirmation"), and its i18n lookup keys stay as they are.
- A trails test covers `passwordConfirmation`, and a devise page renders
  "Password confirmation".
