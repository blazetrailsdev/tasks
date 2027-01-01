---
title: "The gem map covers service clients and tools with an npm or native form"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: gems
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12186
claim: "2027-01-01T21:59:04Z"
assignee: "aasm-callbacks-are-not-model-macros"
blocked-by: null
closed-reason: null
---

## Context

`packages/app-parity/lib/gem-not-needed.json` maps a gem to the npm package or native form that
replaces it. Many common gems are not in it, so they are `no port`, lower the `deps` score, and
are ranked by `plan gems` as if trails had to port them. Two groups need only an entry:

- **A client or library with a counterpart on npm:** `aws-sdk-*`, `twilio-ruby`, `octokit`,
  `gitlab`, `googleauth`, `slack-notifier`, `analytics-ruby`, `launchdarkly-server-sdk`,
  `datadog`, `dogstatsd-ruby`, `opentelemetry-*`, `sentry-sidekiq`, `faraday` and its
  middleware, `rest-client`, `httparty`, `http-cookie`, `premailer-rails`, `phone`, `semantic`,
  `ruby-saml`, `pg_query`, `css_parser`, `rexml`, `csv`
- **A tool for Ruby processes or tests:** `pronto*`, `parallel_tests`, `test-prof`, `stackprof`,
  `flamegraph`, `memory_profiler`, `rbtrace`, `rack-mini-profiler`, `shoulda-matchers`,
  `mock_redis`, `i18n-tasks`, `good_migrations`, `warning`, `awesome_print`, `colorize`, and
  `rspec_junit_formatter`, which `rspec-*` misses because of its underscore

## Acceptance criteria

- [ ] Each gem above has an entry, or the PR says why it has none.
- [ ] Each `use` names a maintained package, and its `reason` names what it lacks where that is
      known, as the entries for the standard library do.
- [ ] No entry covers a gem that hooks into Active Record, Active Model or Action Pack, such
      as `acts-as-taggable-on`: those need a port or a guide.
- [ ] An `opentelemetry-*` entry does not put a transitive gem into the `deps` score.
