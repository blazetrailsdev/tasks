---
title: "Readiness tells a call to a ported gem from an unknown method"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: readiness
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12103
claim: "2026-12-31T01:30:42Z"
assignee: "a-def-in-instance-eval-is-a-singleton-method"
blocked-by: null
closed-reason: null
---

## Context

`I18n.t` is listed as `undefined I18n.t`, a call to an unknown method, although trails
ports the gem as `@blazetrails/i18n`. The manifest has an `I18n` entity without methods,
because Rails opens the module for `I18n::Railtie`, so the resolver knows the receiver and
not the method. The same line is what a real gap looks like, so the reader cannot tell
them apart.

## Acceptance criteria

- [ ] A call on a constant of a gem that `gem-registry.json` or `gem-not-needed.json`
      covers is counted as a call to that gem, not as unresolved or unknown.
- [ ] The readiness line of each level has a count for calls to covered gems, and one for
      calls to gems with no port.
- [ ] `I18n.t`, `I18n.l` and `I18n.with_locale` are calls to `i18n`.
- [ ] A constant the app defines itself wins over a gem's.
- [ ] Nothing is claimed about whether the gem's method is ported: the README says so.
