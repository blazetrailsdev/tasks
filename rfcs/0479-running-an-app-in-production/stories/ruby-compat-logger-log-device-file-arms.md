---
title: "Logger rotates its log file"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: errors-and-logs
packages: ["ruby-compat"]
deps: ["flock-lockfile-survives-holder-death"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12156
claim: "2027-01-01T04:52:01Z"
assignee: "bin-jobs-check-exits-with-a-connection-open"
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/src/logger/log-device.ts` ports stdlib `Logger::LogDevice`
(`vendor/ruby/v3.3.11/lib/logger/log_device.rb`) for its IO arm only. Left out,
each receipted `CONVERGEABLE ruby-compat-logger-log-device-file-arms`:

- `include MonitorMixin` / `mon_initialize` and the `synchronize` blocks in
  `write`, `close`, `reopen` (`log_device.rb:12,17,33,54,66`). ruby-compat's
  `Monitor#synchronize` is async; `write` is synchronous.
- Log rotation: `include Period` (`period.rb`), `next_rotate_time`,
  `check_shift_log`, `lock_shift_log`, `shift_log_age`, `shift_log_period`
  (`log_device.rb:22-27,35-41,125-206`).
- `open_logfile` opens `File::WRONLY | File::APPEND` and falls to
  `create_logfile` (`CREAT | EXCL`, `flock`, `add_log_header`) on `ENOENT`
  (`log_device.rb:95-123`). ruby-compat `File.open` takes only a string mode,
  so the port opens `"a"` and never writes the header.
- `set_dev` checks `respond_to?(:close)` as well as `:write`
  (`log_device.rb:80`); the port drops it because existing callers pass
  write-only sinks.

## Acceptance criteria

- `open_logfile` / `create_logfile` / `add_log_header` are ported as written.
- Rotation and `Period` ported; a size-shift test mirrors Ruby's
  `test/logger/test_logdevice.rb`.
- `synchronize` and the `close` check converge or are ratified; every
  `CONVERGEABLE ruby-compat-logger-log-device-file-arms` receipt is gone.
- Where `flock` falls back to a lock file, a leftover `<path>.lock` never blocks
  `write`. `lock_shift_log` and `create_logfile` try `LOCK_NB` a limited number of
  times, then warn and keep logging: the first skips that rotation, the second
  opens the file without the lock. A test starts with a leftover `.lock` file.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran: a `Logger` with a shift size of 1,000 bytes wrote one file of 30,600 bytes and never rotated. trails already passes a size: `config.logFileSize` reaches `new Logger(file, 1, size)` (`packages/trailties/lib/application/bootstrap.ts:75`), so the setting does nothing today. It is 100 MB in development and test (`configuration.ts:375`), and unset in production, where a generated app logs to STDOUT. The apps affected in production are those that log to a file.

The file is now `packages/ruby-compat/lib/logger/log-device.ts`.

`File.open` takes integer `O_*` flags now (`packages/ruby-compat/lib/file.ts:177`), so that part of the first criterion is done and was removed. What is left is about 250 lines of Ruby (`log_device.rb` and `period.rb`) with their tests, so the estimate went from 500 to 400.

This story waits for `flock-lockfile-survives-holder-death`. `create_logfile` and `lock_shift_log` take `LOCK_EX` (`log_device.rb:106`, `:150`), and trails' synchronous `flock` retries for as long as `<path>.lock` exists. If a process were killed while rotating, the next one to rotate would block its event loop inside `Logger#write`.

## Ruling 2026-12-30

The operator allowed synchronous file calls in `write` for rotation.

The lock story does not fix this everywhere. Images without `flock` or `perl`, such as distroless ones, keep the lock file, so the last criterion covers them here.
