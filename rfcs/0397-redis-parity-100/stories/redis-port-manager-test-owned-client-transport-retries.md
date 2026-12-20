---
title: "redis-port-manager-test-owned-client-transport-retries"
status: closed
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps:
  - redis-api-missing-commands-geo-and-more
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "superseded: RFC 0397 re-cut by subsystem after re-measuring on trails cecb4e18b0 (source+tests per story); see README Stories"
---

## Context

`test_owned_client_never_runs_the_source_clients_transport_retries`
(`vendor/redis/v6.1.1/test/redis/keyspace_notifications/manager_test.rb:1098`) was left out
of trails#11622, which ported the other 45 `manager_test.rb` tests to
`packages/redis/test/redis/keyspace-notifications/manager.test.ts`. The test drives
`Redis#keyspace_notifications` (`vendor/redis/v6.1.1/lib/redis/keyspace_notifications.rb`,
`keyspace_notifications.rb → keyspaceNotifications`), which builds the manager over
`dup(reconnect_attempts: 0)` and is not yet ported (it is listed on
`redis-api-missing-commands-geo-and-more`).

## Acceptance criteria

- [ ] Port `test_owned_client_never_runs_the_source_clients_transport_retries` verbatim into `packages/redis/test/redis/keyspace-notifications/manager.test.ts`.
- [ ] It passes against `Redis#keyspaceNotifications`.
