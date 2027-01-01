---
title: "pg: connect_timeout restarts with only the hosts not yet tried"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12172
claim: "2027-01-01T18:02:20Z"
assignee: "example-chat-bin-jobs-exits-after-its-command"
blocked-by: null
closed-reason: null
---

## Context

`PG::Connection#polling_loop` calls `remove_current_host(iopts)` on every poll (`vendor/pg/v1.6.3/lib/pg/connection.rb`, `def polling_loop`), so each host that libpq has moved on to is removed from the list. When `connect_timeout` expires, `reset_start2` restarts with the hosts not yet tried.

trails calls `removeCurrentHost` once per turn of `pollingLoop` (`packages/pg/lib/connection.ts`), but `_waitConnecting` waits for the whole host walk in `_connectStart`, so only the first host is ever removed before a timeout. With `hostaddr: "A,B,C"`, where A refuses and B never answers, the restart list is `B,C`: B is tried, and waited for, a second time, and the message holds it twice.

Found in the review of `pg-connect-failure-reports-every-address`, from reading; not run.

## Acceptance criteria

- [ ] With a first host that refuses, a second that accepts and never answers, and a third that refuses, a `connect_timeout` connect tries each host once.
- [ ] The `PG::ConnectionBad` message holds one line per host, in order. The test fails on the current code.
