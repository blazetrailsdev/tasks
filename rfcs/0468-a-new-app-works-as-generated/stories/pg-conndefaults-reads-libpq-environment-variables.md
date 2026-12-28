---
title: "pg-conndefaults-reads-libpq-environment-variables"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: ["pg"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:18:04Z"
assignee: "pg-conndefaults-reads-libpq-environment-variables"
blocked-by: null
closed-reason: null
---

## Context

libpq's `PQconndefaults` fills each conninfo option from its environment variable (`envvar`) first and falls back to the compiled default. The gem's `PG::Connection.conndefaults` is a direct call to it, so with `PGPORT=25507` set, `PG.connect` connects to port 25507.

`packages/pg/lib/connection.ts`'s `conndefaults()` answers `val: COMPILED_DEFAULTS[keyword] ?? null` and never reads `CONNINFO_OPTIONS[keyword].envvar`, although the table names every variable. The connect path takes its defaults from `conndefaults()`, so `port` is always given as `"5432"` and the `PGPORT` fallback in the npm driver is never reached.

Found while running the ActiveRecord PostgreSQL lane against a container on another port (RFC 0061 bundle): with `PGPORT` set and no `PG_TEST_URL`, every connection went to whatever server listened on 127.0.0.1:5432. CI does not see it because its service is on 5432.

## Acceptance criteria

- `conndefaults()` answers the value of an option's environment variable when it is set, else the compiled default, as libpq does. The environment is read through `@blazetrails/ruby-compat/process-adapter`.
- An explicit connection parameter still wins over the environment variable.
- A test covers `PGPORT` set, unset and overridden by `port:`, and fails on the current code.
