---
title: "Mysql2 Client#connect passes the driver only the gem's connect arguments"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: connections
packages: ["mysql2"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12142
claim: "2027-01-01T00:21:40Z"
assignee: "mysql2-client-connect-passes-only-the-gems-connect-arguments"
blocked-by: null
closed-reason: null
---

## Context

`Mysql2::Client#initialize` hands the connection exactly eight values,
`connect user, pass, host, port, database, socket, flags, conn_attrs`
(`vendor/mysql2/0.5.6/lib/mysql2/client.rb:81-97`). Every other key of the
options hash stays in `@query_options` (`:26-27`) or goes through a named
writer, so an unknown key never reaches libmysql.

`Client#connect` (`packages/mysql2/lib/client.ts:908-911`) starts from
`{ supportBigNumbers: true, ...this.queryOptions }` and deletes the names in
`NOT_DRIVER_OPTIONS` (`:477-480`) and the default query options. A key missing
from that denylist reaches the npm driver. ActiveRecord passes the whole
database configuration (`Mysql2Adapter.new_client(config)`,
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/mysql2_adapter.rb:25-26`),
so a config with `migrationsPaths` or `schemaDump` prints, on every connection:

    Ignoring invalid configuration option passed to Connection: migrationsPaths.
    This is currently a warning, but in future versions of MySQL2, an error will
    be thrown if you pass an invalid configuration option to a Connection

Seen on MariaDB 11 with the devise test app
(`packages/devise/test/trails-app/config/database.ts`) during trails#11381. The
turbo and activestorage test apps build their config the same way.

`mysql-adapter-arg-whitelist` (RFC 0023) closed an earlier form of this as
trails-only plumbing in `buildAdapterArg`, before the gem was ported. The gem's
`connect` call is now the Rails-side shape to converge on.

## Acceptance criteria

- `Client#connect` builds the driver config from its own arguments and the
  values the option writers set, as the gem does, and does not spread
  `queryOptions`. `NOT_DRIVER_OPTIONS` is deleted.
- Any npm-only option a caller in this repo relies on today is found first and
  given a named path, not a denylist exemption.
- A test connects with `migrationsPaths` and `schemaDump` in the options and
  sees no "Ignoring invalid configuration option" warning. It fails on the
  current code.
- The mysql2 gem specs and the MariaDB lane stay green.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Read: `connect` still spreads `queryOptions` and deletes `NOT_DRIVER_OPTIONS` (`packages/mysql2/lib/client.ts:510`, `:941-944`).
