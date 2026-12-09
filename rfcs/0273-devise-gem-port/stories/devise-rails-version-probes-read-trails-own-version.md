---
title: "devise-rails-version-probes-read-trails-own-version"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11289
claim: "2026-12-09T13:09:06Z"
assignee: "devise-hooks-proxy-delegates-request-to-warden"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/test/rails_app/config/boot.rb:7-23` defines
`Devise::Test.rails71_and_up?`, `rails70_and_up?` and `rails70?` over
`Rails::VERSION::MAJOR` and `Rails.version`. The port,
`packages/devise/test/trails-app/config/boot.ts` (trails#11287), reads
`Trails.VERSION.MAJOR` and `Trails.version()`, and trails' own version is
`0.1.0-alpha…` (`packages/trailties/lib/gem-version.ts`), so all three answer
`false` where Rails 8.0.5.2, the tree trails mirrors, answers `true`, `true`,
`false`. Readers so far:
`packages/devise/test/trails-app/config/environments/test.ts` (takes the legacy
`show_exceptions = false` arm, `config/environments/test.rb:27-31`),
`config/application.ts` (skips `cache_format_version = 7.0`,
`config/application.rb:49-51`), and `vendor/devise/v5.0.4/test/orm/active_record.rb:8-12`
once it is ported. The gem's lib has more such probes
(`grep -rn "Rails::VERSION\|Rails.version\|Rails.gem_version" vendor/devise/v5.0.4/lib`).

## Acceptance criteria

- An operator ruling on what `Rails::VERSION` / `Rails.version` /
  `Rails.gem_version` answer in a ported gem that probes them: trails' own
  version, or the Rails version trails mirrors.
- The devise test app's three predicates answer as they do on Rails 8.0, and
  the casts in `config/environments/test.ts` (`false as never`) and
  `config/application.ts` go away.
