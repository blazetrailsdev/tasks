---
title: "mysql2-new-client-error-args-match-rails"
status: closed
updated: 2027-01-01
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Done in trails#12142: newClient passes config.database, username and host, and parseUriField is gone. Checked on trails 00ffb1e3a4, 2027-01-01."
---

## Context

`Mysql2Adapter.newClient` (`packages/activerecord/lib/connection-adapters/mysql2-adapter.ts`) raises `NoDatabaseError.dbError(config.database ?? "unknown")`, `usernameError(config.username ?? config.user ?? parseUriField(config, "username") ?? "unknown")`, and `hostnameError(config.host ?? parseUriField(config, "hostname") ?? "unknown")`. Rails passes `config[:database]`, `config[:username]` and `config[:host]` directly (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/mysql2_adapter.rb:30,32,34`). `parseUriField` is an invented helper with no Rails counterpart. Rails resolves the URL into the config hash before the adapter sees it.

## Acceptance criteria

- `newClient` passes `config.database`, `config.username` and `config.host` exactly as Rails does.
- `parseUriField` is deleted. Any test that relied on it either sets the resolved keys or is shown to be covered by URL resolution in `DatabaseConfigurations`.
