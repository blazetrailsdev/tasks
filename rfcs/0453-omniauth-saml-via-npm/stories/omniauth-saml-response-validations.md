---
title: "Check a verified SAML response as ruby-saml does: status, issuer, audience, times and subject"
status: in-progress
updated: 2026-12-28
rfc: "0453-omniauth-saml-via-npm"
cluster: saml-adapter
packages: ["omniauth-saml"]
deps:
  - omniauth-saml-verified-assertion
  - nokogiri-xml-schema-validates-a-document
deps-rfc: []
est-loc: 950
priority: null
pr: trails#11975
claim: "2026-12-28T04:25:34Z"
assignee: "omniauth-saml-response-validations"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5.2. node-saml leaves these checks out, or makes them differently. Port them from
ruby-saml's `response.rb`, with its messages and option names:

| Check                     | Line   | Check                           | Line   |
| ------------------------- | ------ | ------------------------------- | ------ |
| Order of the checks       | `:399` | `validate_one_conditions`       | `:688` |
| `validate_success_status` | `:437` | `validate_one_authnstatement`   | `:704` |
| `validate_structure`      | `:449` | `validate_conditions`           | `:721` |
| `validate_id`, `_version` | `:486` | `validate_issuer`               | `:745` |
| Duplicated attributes     | `:546` | `validate_session_expiration`   | `:771` |
| `validate_in_response_to` | `:626` | `validate_subject_confirmation` | `:791` |
| `validate_audience`       | `:641` | `validate_name_id`              | `:830` |
| `validate_destination`    | `:664` | `Attributes` (`attributes.rb`)  | all    |

The signature is verified first here and last in ruby-saml, so a response with two faults may report
the other one. The outcome is the same.

The schema files are already in `lib/ruby-saml/schemas/`, from `omniauth-saml-package-and-settings`.

## Acceptance criteria

- [ ] **Identity comes only from verified bytes.** `nameId`, `sessionindex`, `attributes`, conditions,
      audience and subject confirmation are read from the previous story's return value. Only the
      Response's attributes, `Status` and `Issuer` come from the received document. Reading
      `nameId` or `sessionindex` before `isValid` resolves raises. `attributes` starts empty,
      accepts the write the strategy makes first (`saml.rb:170`), and keeps it.
- [ ] Each check in the table has an accepted case and a rejected case that asserts ruby-saml's
      message. ruby-saml's `test/responses/invalids/` holds most of the rejected ones.
- [ ] Audience: a match passes, a mismatch fails, no `spEntityId` skips the check, and an assertion
      with no audience passes unless `strictAudienceValidation` is on.
- [ ] Issuer: checked on the Response and the Assertion when `idpEntityId` is set, not otherwise.
- [ ] Destination: a wrong or empty one fails, a missing one passes, `skipDestination` skips it.
- [ ] Times: `NotBefore`, `NotOnOrAfter` and `SessionNotOnOrAfter` each fail on the wrong side of the
      boundary, and `allowedClockDrift` moves it by exactly that much.
- [ ] Subject confirmation: a wrong `Recipient`, a wrong `InResponseTo`, an expired one, and a method
      other than bearer are each rejected; one good confirmation among several is enough.
- [ ] `InResponseTo` is compared with `matchesRequestId` only when that option is given. A test shows
      that a response with no request behind it, and the same response sent twice, are accepted. This
      records what the gem does (RFC § Design 5.6).
- [ ] `NameID`: an empty one always fails. A missing one fails with `security.wantNameId` and passes without it.
- [ ] Every `skip…` option has a test, and none of them skips the signature.
- [ ] `Attributes` answers `[]`, `[]=`, `fetch`, `multi`, `all` and `each` as Ruby's does, for one
      value, several values, an empty value and `xsi:nil`.
