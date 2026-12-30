---
title: "trails-parity says when the app is not on the Rails version trails ports"
status: draft
updated: 2026-12-30
rfc: "0000-app-parity-on-large-apps"
cluster: rails-version
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 140
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails ports one Rails version, the latest (`vendor/rails/v8.1.4.1` today). App parity
compares every app with that version and hardly says so. An app on Rails 7.1 with
`config.load_defaults 7.1` prints:

```text
port gems: 1/3 direct gems (33.3%), 1 framework, 2 no port, 1 drifted, 0 excluded
  framework: rails 7.1.3, @blazetrails/trails, drift: ported from 8.1.4.1
```

- The gap is one gem's drift note, below the totals, although it affects every level.
- `--readiness` prints `against Rails v8.1.4.1` and not the app's version.
- `config.load_defaults` is a call, so the `config` level does not count it, and readiness
  lists it as `unresolved config.load_defaults`. An app can be on Rails 8.1 and still run
  with 7.1 behaviour.
- `scaffold` and `plan` say nothing.

The RFC's "Rails version" section holds the policy: upgrade Rails in Ruby first, then
port. The drift rule is `isDrifted` (`packages/app-parity/lib/deps.ts:109`), which
compares major and minor.

## Acceptance criteria

- [ ] Every report (`trails-parity`, `--readiness`, `plan`, `plan gems`, `scaffold`)
      starts with one line on Rails when the app is on another major or minor: the app's
      version, the version trails ports, and that the app should be upgraded in Ruby
      first.
- [ ] The version is read from `Gemfile.lock`: `rails`, else `railties`, so an app that
      lists the Rails gems one by one is covered. A `Gemfile.lock` that pins Rails to a
      git revision prints its version.
- [ ] An app that is newer than trails gets a different line: this release of trails does
      not port that Rails version yet.
- [ ] A literal `config.load_defaults` in `config/application.rb` that is lower than the
      ported version is reported in the same place, and so is an application that never
      calls it. A computed version is reported as unread.
- [ ] Files named `config/initializers/new_framework_defaults_*.rb` are named as the
      unfinished part of an upgrade, not scored as initializers to port.
- [ ] A patch difference alone prints nothing.
- [ ] `--json` has `rails: { app, ported, loadDefaults }` at the top level. The exit code
      does not change.
- [ ] The README has a section that states the policy, with a link to the Rails upgrade
      guide.
- [ ] The versions of the message are tested with an older, an equal and a newer app.
