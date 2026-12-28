---
title: "Port writebook's remaining config settings and initializers"
status: in-progress
updated: 2026-12-28
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11987
claim: "2026-12-28T14:54:21Z"
assignee: "app-migration-owner-status-follows-ancestors-in-other-files"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:app writebook --level config --missing` reports 41/74 after trails#11934.
Paths are under `vendor/writebook/v1.2.9/` and `examples/electron-writebook/`.

Initializers with no port:

- `config/initializers/filter_parameter_logging.rb:6`: `filter_parameters += [:passw, :email, :secret, :token, :_key, :crypt, :salt, :certificate, :otp, :ssn]`. The example has no `filterParameters` setting of its own.
- `config/initializers/active_storage.rb`: an `after_action only: :show` on `ActiveStorage::DiskController` that calls `expires_in 1.year, public: false`.
- `config/initializers/sqlite3.rb`: prepends a `configure_connection` that sets a `busy_handler` from `@config[:retries]`.

`config/environments/production.rb` against `config/environments/production.ts`:

- `:41` `log_level` defaults to `"info"`; the port defaults to `"warn"`.
- `:31` `logger`, `:36` `log_tags = [:request_id]`, `:47` `public_file_server.headers`, `:53` `i18n.fallbacks`, `:56-57` `assume_ssl` / `force_ssl` from `DISABLE_SSL`, `:65` `active_job.queue_adapter`.

`config/environments/development.rb` against `development.ts`: `:18` `server_timing`, `:23-31` the caching branch, `:46,49` `disallowed_deprecation*`, `:55` `verbose_query_logs`, `:58` `verbose_enqueue_logs`, `:64` `annotate_rendered_view_with_filenames`.

`config/environments/test.rb` against `test.ts`: `:21` `public_file_server.headers`, `:25` `action_controller.perform_caching`, `:48,51` `disallowed_deprecation*`.

Also `config/application.rb:28` `active_support.to_time_preserves_timezone`.

`forwarded_header.rb` is `writebook-forwarded-header-initializer`, not this story.

## Acceptance criteria

- `config/initializers/filter-parameter-logging.ts` sets writebook's list, and a test shows a password and an email address filtered from the logged parameters.
- `config/initializers/active-storage.ts` and `config/initializers/sqlite3.ts` port their Ruby files.
- The production `logLevel` default is `"info"`.
- Each setting listed above is ported at the Rails value. One the packaged Electron app cannot use (SSL, Resque) is left out by a config exclusion with its reason.
- `pnpm parity:app writebook --level config` lists none of the items above as missing.
