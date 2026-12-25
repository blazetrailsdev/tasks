---
title: "letter-opener: Launchy.open over the npm open package"
status: done
updated: 2026-12-24
rfc: "0424-devise-gallery-example"
cluster: letter-opener
packages: ["letter-opener"]
deps: ["letter-opener-package-setup"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11826
claim: "2026-12-24T22:41:11Z"
assignee: "letter-opener-package-setup"
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 4. letter_opener makes one
call: `::Launchy.open("#{settings[:file_uri_scheme]}#{messages.first.filepath}")`
(`delivery_method.rb:26`). The first argument is a bare path by default, and may have a
`file://` prefix. launchy's own `open` is `lib/launchy.rb:27-52`: it wraps any failure in
`Launchy::Error`, or yields it when a block is given.

## Acceptance criteria

- [ ] `lib/launchy.ts` has `Launchy.open(uri, options, block)` and `Launchy.Error`, and
      nothing else public.
- [ ] A bare path, a path with spaces and a `file://` URI each reach npm `open` in a form
      it accepts. A unit test covers each.
- [ ] `LAUNCHY_DRY_RUN=true` prints the target to standard output and starts no process.
- [ ] A failure raises `Launchy.Error` with launchy's message, or goes to the block when
      one is given.
- [ ] With no browser on the machine, the error names the file, so the message can still
      be read. A test simulates it.
- [ ] `open` is imported so that a bundler alias can replace it
      (`playground-opens-launched-urls` does).

## Notes

`open` resolves once the child process starts, so a missing `xdg-open` can surface later as
an `error` event on the child. Check which one happens before writing the failure path.
