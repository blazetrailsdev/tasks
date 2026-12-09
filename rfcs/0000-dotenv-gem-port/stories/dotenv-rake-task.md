---
title: "Port dotenv/tasks (the dotenv rake task)"
status: draft
updated: 2026-12-09
rfc: "0000-dotenv-gem-port"
cluster: dotenv-tooling
packages: ["dotenv"]
deps: ["dotenv-load-and-overwrite"]
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC open question 5. `vendor/dotenv/v3.2.0/lib/dotenv/tasks.rb:1-7`:

```ruby
desc "Load environment settings from .env"
task :dotenv do
  require "dotenv"
  Dotenv.load
end

task environment: :dotenv
```

A Rakefile requires it to load `.env` before any task that depends on
`environment`. The gem has no spec for it. `@blazetrails/rake` is ported
(`packages/rake`).

## Acceptance criteria

- [ ] `lib/tasks.ts` defines both tasks through `@blazetrails/rake`'s DSL when
      imported, with the `desc` text unchanged.
- [ ] `@blazetrails/rake` is an optional peer dependency; importing the
      package entry does not load it.
- [ ] `test/tasks.trails.test.ts` imports the file into a fresh rake
      application, invokes `environment`, and finds the fixture `.env` loaded.

## Verification

```sh
pnpm vitest run packages/dotenv/test/tasks.trails.test.ts
```
