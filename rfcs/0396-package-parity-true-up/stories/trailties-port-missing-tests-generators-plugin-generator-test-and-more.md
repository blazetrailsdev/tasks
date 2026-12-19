---
title: "trailties: port 22 missing tests across 2 files"
status: in-progress
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: trailties-tests
packages:
  - "trailties"
deps: []
deps-rfc: []
est-loc: 308
priority: null
pr: trails#11583
claim: "2026-12-19T20:06:19Z"
assignee: "trailties-test-application-uploads-and-bin-setup"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package trailties --missing --cached` on trails `3d2c9df2a7` reports these 22 Ruby tests with no TS counterpart.

- `generators/plugin_generator_test.rb → generators/plugin-generator.test.ts`
  - initializes git repo with main branch without user default
  - version control initializes git repo with user default branch
  - generating in full mode with almost of all skip options
  - ensure that plugin options are not passed to app generator
  - ensure that test dummy can be generated from a template
  - default database dependency is sqlite
  - no duplicate gemfile entries when using prerelease
  - generation does not run bundle install
  - generation does not run bundle install with full and mountable
  - ensure that migration tasks work with mountable option
  - plugin passes generated test
  - dummy application uses dynamic rails version number
  - creating plugin only specify plugin name in app directory adds gemfile entry
  - creating plugin in application skips license
  - generating controller inside mountable engine
  - scaffold generator for mountable api plugins
  - model with existent application record in mountable engine
  - generate application mailer when does not exist in mountable engine
  - generate mailer layouts when does not exist in mountable engine
  - generate application job when does not exist in mountable engine
  - app update generates bin file
- `application/multiple_applications_test.rb → application/multiple-applications.test.ts`
  - isolate namespace on an application

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package trailties --missing` no longer lists any of them.
