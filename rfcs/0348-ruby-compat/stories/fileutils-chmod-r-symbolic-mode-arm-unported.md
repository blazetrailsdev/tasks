---
title: "FileUtils.chmodRAsync: port fu_mode's symbolic String arm (symbolic_modes_to_i)"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: unported arm with no caller"
---

## Context

Surfaced by trails#8318. `FileUtils.chmodRAsync(mode, list)`
(`packages/ruby-compat/lib/file-utils.ts`) types `mode` as `number` and passes it straight to
`Entry_#chmodAsync`. Ruby's `chmod_R` (`vendor/ruby/v3.3.11/lib/fileutils.rb:1815-1830`) calls
`ent.chmod(fu_mode(mode, ent.path))`, and `fu_mode` (`fileutils.rb:1721-1723`) sends a String
mode (`"u+x"`, `"go-w"`, `"a=rX"`) through `symbolic_modes_to_i`, which resolves it against each
entry's current mode. The verbose line's `mode_to_s` (`fileutils.rb:1726-1728`) prints a String
mode as given. Only the Integer arm is ported.

Thor's `chmod(path, mode, config)` (`vendor/thor/v1.3.2/lib/thor/actions/file_manipulation.rb:145-153`)
forwards whatever mode the caller passes to `FileUtils.chmod_R`, so a generator calling
`chmod "bin/x", "u+x"` has no arm to reach.

## Converged so far

Checked against trails `68bf2aeacf` on 2026-12-01.

- chmodRAsync takes number | string (ruby-compat/lib/file-utils.ts:1905) through symbolicModesToIAsync (:865, :927) with userMask/applyMask (:831, :851) and ArgumentError (:843, :873), tested in ruby-compat/test (the file-utils mode table, :838).
- the helpers are public statics and no fuMode / modeToS spelling exists.

## Acceptance criteria

- [ ] `symbolic_modes_to_i` and its helpers (`user_mask`, `mode_mask`, `apply_mask`) are ported as
      module-private functions at their Ruby names, and `fu_mode` / `mode_to_s` with both arms.
- [ ] `chmodRAsync` accepts `number | string`, calls `fuMode(mode, ent.path)` per entry as Ruby
      does, and prints a String mode verbatim under `verbose`.
- [ ] `.trails.test.ts` cases cover `u+x`, `go-w`, `a=rX` on a file and on a directory, checked
      against `ruby` 3.3.11.
