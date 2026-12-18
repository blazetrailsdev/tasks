---
title: "Jobs level: ActiveJob jobs, mailers and ActionCable channels"
status: draft
updated: 2026-12-18
rfc: "0394-rails-app-migration-parity"
cluster: app-levels
packages: [parity, app-parity]
deps: [app-migration-level-taxonomy-and-report, app-migration-views-level]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`app/jobs`, `app/mailers` and `app/channels` are counted today only as plain
`def`s (`extract-ruby-app.rb:32`); `queue_as`, `retry_on`, `default from:` and
`stream_from` declarations are invisible. Writebook's port has
`examples/electron-writebook/app/channels`.

## Acceptance criteria

- [ ] Jobs report `perform`, `queue_as`, `retry_on`, `discard_on`, and callbacks.
- [ ] Mailers report actions, `default` options and `layout`; each mailer
      action's view is cross-linked to the views level.
- [ ] Channels report `subscribed` / `unsubscribed`, actions and
      `stream_from` / `stream_for`.
- [ ] The level prints one combined percentage with jobs / mailers / channels
      sub-lines.
- [ ] Fixture tests cover a job, a mailer and a channel; verified against
      Campfire (RFC 0262), whose `app/jobs` has real jobs (writebook has only
      base classes).
- [ ] Config: the jobs, mailers and channels sub-levels are each a level
      key (`levels.jobs.mailers`, …) accepting `disabled: { reason }`, an
      exclusion under the RFC's rules.
