---
title: "trails-parity says when the app is not on the Rails version trails ports"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: rails-version
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 140
priority: null
pr: trails#12080
claim: "2026-12-30T18:29:38Z"
assignee: "app-parity-counts-duplicate-example-titles"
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
      starts with one line on Rails when either of two things is behind: the Rails
      version, by major or minor, or `config.load_defaults`. The line names what is
      behind, the version trails ports, and that the app should be upgraded in Ruby first.
- [ ] An app that has both gaps gets one line that names both:
      `Rails: this app is on 7.1.3 with load_defaults 7.0, and trails ports 8.1. Upgrade the Rails app first.`
      An app on 8.1 with old defaults gets the same line about its defaults only.
- [ ] The version is read from `Gemfile.lock`: `rails`, else `railties`, so an app that
      lists the Rails gems one by one is covered. A `Gemfile.lock` that pins Rails to a
      git revision prints its version.
- [ ] An app that is newer than trails gets this line instead, whatever its
      `load_defaults`: this release of trails does not port that Rails version yet.
- [ ] A literal `config.load_defaults` in `config/application.rb` that is lower than the
      ported version is a gap in the first line, and so is an application that never calls
      it (`no load_defaults`). A computed version is not a gap. The line is printed for it
      too, alone or beside a version gap, and says `load_defaults could not be read`,
      without the advice to upgrade when nothing else is behind.
- [ ] Files named `config/initializers/new_framework_defaults_*.rb` are named on a second
      line, as the unfinished part of an upgrade, and not scored as initializers to port.
      This lowers the item count of the `config` level, so the PR states the change on
      writebook.
- [ ] A patch difference alone prints nothing.
- [ ] `--json` has `rails: { app, ported, loadDefaults }` at the top level. The exit code
      does not change.
- [ ] The README has a section that states the policy, with a link to the Rails upgrade
      guide.
- [ ] Tests cover an app that is older, equal and newer; one on 8.1 with older
      `load_defaults`; one with both gaps; one with no `load_defaults` call; and one with
      a computed version.
