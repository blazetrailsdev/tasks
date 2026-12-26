---
title: "Port the CLI"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps:
  [
    sidekiq-manager-and-launcher,
    sidekiq-embedded-and-systemd,
    sidekiq-iterable-job,
    sidekiq-metrics,
    sidekiq-active-job-and-rails,
  ]
deps-rfc: []
est-loc: 700
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:35:16Z"
assignee: "sidekiq-cli"
blocked-by: null
closed-reason: null
---

## Context

`cli.rb` (436 lines) and `bin/sidekiq`: options, the YAML config file, booting the app, and signal handling through a self-pipe. Loading it installs the metrics middleware and the iterable interrupt handler (`cli.rb:434-436`).

## Acceptance criteria

- [ ] `npx sidekiq` boots a trails app and runs its jobs; `-r`, `-c`, `-q`, `-C`, `-e`, `-t` and `-v` work.
- [ ] TSTP quiets, TERM and INT stop within the timeout, and TTIN logs each thread.
- [ ] The 43 tests of `cli_test.rb` are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
