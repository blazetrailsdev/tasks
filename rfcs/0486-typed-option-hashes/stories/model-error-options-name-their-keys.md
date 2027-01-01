---
title: "Errors methods and ModelName#human name the options Active Model reads"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: other-packages
packages: ["activemodel"]
deps: ["form-field-helpers-type-their-options"]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

`Errors#added`, `#where`, `#delete`, `#generateMessage` and `#asJson` (`packages/activemodel/lib/errors.ts`) and `ModelName#human` take open hashes. `Errors#add` already names `message`.

From `vendor/rails/v8.1.4.1/activemodel/lib/active_model/`:

- Error options are mostly data, because any key can be interpolated into the message (`count`, `value`). Active Model itself reads `message`, and removes `if`, `unless`, `on`, `allow_nil`, `allow_blank` and `strict` (`CALLBACKS_OPTIONS` and `MESSAGE_OPTIONS` in `error.rb`).
- `as_json` reads only `full_messages` (`errors.rb:245`).
- `human` reads `default` and passes the rest to `I18n.translate` (`naming.rb:196`).

## Acceptance criteria

- One type names `message` and the six callback keys, and stays open for interpolated values. `add`, `added`, `where`, `delete` and `generateMessage` share it.
- `asJson` names `fullMessages`, open or closed as RFC question 1 settles it. `null` is still accepted.
- `human` names `default` and `count`, and stays open.
- `packages/activemodel/dx-tests/readme.test-d.ts` covers `errors.added("name", ":too_short", { count: 3 })` accepted, and `allowNil: "yes"` rejected.
- No run-time change.
