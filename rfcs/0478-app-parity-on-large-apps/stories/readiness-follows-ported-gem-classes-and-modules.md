---
title: "Readiness follows superclasses and modules of ported gems"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: readiness
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12186
claim: "2027-01-01T21:59:04Z"
assignee: "aasm-callbacks-are-not-model-macros"
blocked-by: null
closed-reason: null
---

## Context

Readiness knows the classes of the app and of Rails. Where an app class gets a method from a
gem that trails ports, the call is an "unknown method":

- `class SessionsController < Devise::SessionsController`: `before_action`, `params` and
  `redirect_to`, which are plain Rails calls, since the chain stops at the Devise class
- `include Pundit::Authorization`: `policy_scope`, `authorize`
- `include Discard::Model`: `kept`, `discarded?`
- `include AASM`: `aasm`, and `state`, `event` and `transitions` in its block

`#parent` and `#lookup` in `packages/app-parity/lib/readiness.ts` read only the app and the
Rails manifest, and `gemOf` credits a gem only when the receiver is its constant.
`plan gems` then gives these calls to any unported gem with a method of that name.

## Acceptance criteria

- [ ] The package ships, for each ported gem, the superclass, the included and extended
      modules and the method names of its public classes and modules, generated beside
      `ported-constants.json`.
- [ ] The Rails calls of a class that descends from a gem's class are calls to Rails.
- [ ] A method that a ported gem's module or class gives is a call to a gem that trails covers.
- [ ] Each of the four cases above has a test.
- [ ] `plan gems` counts none of these calls as a site of another gem.
- [ ] A method the app defines itself wins over a gem's.
