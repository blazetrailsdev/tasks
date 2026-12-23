---
title: "Port Dotenv::LogSubscriber and log_subscriber_spec.rb"
status: in-progress
updated: 2026-12-23
rfc: "0287-dotenv-gem-port"
cluster: dotenv-trails
packages: ["dotenv"]
deps: ["dotenv-trails-railtie", "dotenv-save-restore-modify"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11744
claim: "2026-12-23T04:05:05Z"
assignee: "dotenv-load-entry-and-bundler-require-boot"
blocked-by: null
closed-reason: null
---

## Context

`vendor/dotenv/v3.2.0/lib/dotenv/log_subscriber.rb:1-61` and
`vendor/dotenv/v3.2.0/spec/dotenv/log_subscriber_spec.rb:1-77` (9 examples).
`rails.rb:8` requires it, so it loads with the railtie.

`LogSubscriber < ActiveSupport::LogSubscriber`, `attach_to :dotenv` (`:12`):

- `logger` (`:14-16`) is `Dotenv::Rails.logger`.
- `load(event)` (`:18-22`): `info "Loaded #{color_filename(env.filename)}"`.
- `update(event)` (`:24-28`): `debug "Set #{changed.join(", ")}" if diff.any?`.
- `save(event)` (`:30-32`).
- `restore(event)` (`:34-45`): removed keys in red, restored keys via
  `color_var`, three log lines each behind its own `any?`.
- Private `color_filename` (`:49-51`, the path relative to
  `Dotenv::Rails.root`, yellow), `color_var` (`:53-55`, cyan),
  `color_env_constant` (`:57-59`, green).

Examples: logs when a file is loaded; logs when a new instance variable is
set; logs when an instance variable is overwritten; does not log when an
instance variable is not overwritten; does not log when an instance variable
is unchanged; logs when a snapshot is saved; logs restored keys; logs unset
keys; does not log if no keys unset or restored.

## Acceptance criteria

- [ ] `lib/log-subscriber.ts` ports the class over activesupport's
      `LogSubscriber` (`packages/activesupport/lib/log-subscriber.ts`), with
      the colour constants read from it and `attachTo("dotenv")` run when the
      module loads.
- [ ] `color_filename` uses `Pathname#relative_path_from`, so a file outside
      the root renders with `../` segments as in Ruby.
- [ ] `lib/trails.ts` imports it where `rails.rb:8` requires it.
- [ ] The 9 examples are ported to `test/dotenv/log-subscriber-spec.test.ts`, asserting on
      the logged text including colour escapes where the spec does.

## Verification

```sh
pnpm vitest run packages/dotenv/test/dotenv/log-subscriber-spec.test.ts
```
