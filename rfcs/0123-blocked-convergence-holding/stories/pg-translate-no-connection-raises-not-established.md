---
title: "PG translate_exception: no-connection errors raise ConnectionNotEstablished"
status: closed
updated: 2026-12-14
rfc: "0123-blocked-convergence-holding"
cluster: null
packages: [activerecord]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#8075
claim: "2026-09-25T01:44:13Z"
assignee: "nested-through-polymorphic-accessor-fidelity"
blocked-by: null
closed-reason: 'Already fixed: translateException has Rails'' arms, the trailing-newline split included (postgresql-adapter.ts:1036-1057), and "translate no connection exception to not established" asserts ConnectionNotEstablished over the ported PG::Connection.'
---

## Context

`postgresql-adapter.test.ts` "translate no connection exception to not established" asserts `ConnectionFailed`, where Rails `postgresql_adapter_test.rb` (`test_translate_no_connection_exception_to_not_established`) asserts `ActiveRecord::ConnectionNotEstablished`.

Rails `postgresql_adapter.rb:800-815` (`translate_exception`): a nil-SQLSTATE error matching `/connection is closed/i` or `/no connection to the server/i` becomes `ConnectionNotEstablished`; a `PG::ConnectionBad` becomes `ConnectionFailed` only when its message ends with "\n" (libpq-originated), else `ConnectionNotEstablished`. trails' `translateException` (`postgresql-adapter.ts` ~:1836, :869) yields `ConnectionFailed` for the terminated-backend case.

## Acceptance criteria

- The translate/`ConnectionBad` branch mirrors the Rails arms, including the trailing-newline split.
- The test asserts `ConnectionNotEstablished` like Rails.
