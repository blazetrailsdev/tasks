---
title: "redis: port 27 missing tests across 4 files"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages:
  - "redis"
deps: []
deps-rfc: []
est-loc: 378
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`pnpm parity:test --package redis --missing --cached` on trails `3d2c9df2a7` reports these 27 Ruby tests with no TS counterpart.

- `redis/unknown_commands_test.rb → redis/unknown-commands.test.ts`
  - should try to work
- `redis/url_param_test.rb → redis/url-param.test.ts`
  - url defaults to localhost
  - allows to pass in a url
  - unescape password from url
  - does not unescape password when explicitly passed
  - override url if path option is passed
  - overrides url if another connection option is passed
  - does not overrides url if a nil option is passed
  - does not modify the passed options
  - uses redis url over default if available
  - defaults to localhost
  - ipv6 url
  - user and password
- `redis/xxh3_test.rb → redis/xxh3.test.ts`
  - known answer vectors
  - boundary length vectors
  - hexdigest is deterministic
  - hexdigest is sixteen lowercase hex characters
  - hexdigest differs for different values
  - hexdigest coerces non string values
  - hexdigest handles binary data
- `sentinel/sentinel_command_test.rb → sentinel/sentinel-command.test.ts`
  - sentinel command master
  - sentinel command masters
  - sentinel command slaves
  - sentinel command sentinels
  - sentinel command get master by name
  - sentinel command list subcommand returns empty array when no entries
  - sentinel command ckquorum

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package redis --missing` no longer lists any of them.
