---
title: "full-plugin-generated-classes-resolve-host-parent"
status: in-progress
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11664
claim: "2026-12-21T12:20:53Z"
assignee: "full-plugin-generated-classes-resolve-host-parent"
blocked-by: null
closed-reason: null
---

## Context

In a `--full` (non-isolated) plugin, `bin/trails g controller dashboard foo` writes
`app/controllers/dashboard-controller.ts` with
`import { ApplicationController } from "./application-controller.ts";`
(`packages/trailties/lib/generators/trails/controller/templates/controller.ts.tt:4`), but a
`--full` plugin has no `app/controllers/application-controller.ts`. So
`bin/trails db:migrate TRAILS_ENV=test` fails at `app:environment` with
`LoadError: cannot load such file -- .../app/controllers/application-controller.ts`.

In Rails, `class DashboardController < ApplicationController` in a non-isolated engine resolves
the host (dummy) app's `ApplicationController` through autoload
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/controller/templates/controller.rb.tt`,
`vendor/rails/v8.1.4.1/railties/test/plugin_helpers.rb:39-42`). The same applies to the model,
job and mailer templates' parent imports. Found while closing
`generated-plugin-bin-trails-cannot-boot` (trails#11616), whose `--mountable` half now runs
`g controller`, `db:migrate` and `bin/trails test` end to end.

## Acceptance criteria

- A freshly generated `--full` plugin runs `bin/trails g controller dashboard foo`,
  `bin/trails db:migrate TRAILS_ENV=test` and `bin/trails test` successfully.
- Generated classes in a non-isolated engine resolve a parent the plugin does not define
  (`ApplicationController`, `ApplicationRecord`, `ApplicationJob`, `ApplicationMailer`) the way
  Rails' autoload does, with the decision recorded in `packages/trailties/CLAUDE.md`.
