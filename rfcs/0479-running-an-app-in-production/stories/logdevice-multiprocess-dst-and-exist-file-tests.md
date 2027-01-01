---
title: "logdevice-multiprocess-dst-and-exist-file-tests"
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
claim: "2027-01-01T17:21:44Z"
assignee: "example-chat-bin-jobs-exits-after-its-command"
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/test/logger/logdevice.test.ts` ports 18 of the 27 tests in `vendor/ruby/v3.3.11/test/logger/test_logdevice.rb` (trails#12156). These nine are left:

- `test_shifting_size_in_multiprocess` (`:345`), `test_shifting_age_in_multiprocess` (`:375`) and `test_open_logfile_in_multiprocess` (`:395`). They are the cover, across processes, for the reopen arm of `lock_shift_log` (`vendor/ruby/v3.3.11/lib/logger/log_device.rb:154-158`), ported as `lockShiftLog` in `packages/ruby-compat/lib/logger/log-device.ts`.
- `test_shifting_dst_change` (`:589`), `test_shifting_weekly_dst_change` (`:628`) and `test_shifting_monthly_dst_change` (`:659`). The first two are the cover for the `hour > 12` arm of `next_rotate_time` (`vendor/ruby/v3.3.11/lib/logger/period.rb:24-28`), ported as `Period.nextRotateTime` in `packages/ruby-compat/lib/logger/period.ts`. Ruby runs them in a child process with `TZ` set to `Europe/London`.
- `test_shifting_midnight_exist_file` (`:708`), `test_shifting_weekly_exist_file` (`:752`) and `test_shifting_monthly_exist_file` (`:799`). They cover the `.1` to `.100` suffixes of `shift_log_period` (`log_device.rb:190-199`).

They were left out of trails#12156 for its line ceiling.

Also uncovered by a test: with a real `flock` program, `lockEx` in `log-device.ts` waits for as long as another process holds the log file, and gives up only where a `<path>.lock` file exists. It was checked by hand, with `flock(1)` holding the file for two seconds.

## Acceptance criteria

- [ ] The nine tests are ported in `packages/ruby-compat/test/logger/logdevice.test.ts` under their Ruby names.
- [ ] A test holds the log file's `flock` from another process for over a second, and the rotation happens once it is released.
