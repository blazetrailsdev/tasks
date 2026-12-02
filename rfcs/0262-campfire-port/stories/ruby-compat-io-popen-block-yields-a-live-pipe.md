---
title: "ruby-compat: IO.popen's block form yields a live pipe, so a Timeout around copy_stream can kill the child"
status: done
updated: 2026-12-02
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: ["ruby-compat", "activestorage"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#10888
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`IO.popen` with a block (`packages/ruby-compat/lib/io.ts`, `static async popen`) awaits the
child to exit through `ChildProcessAdapter#popen`, which buffers all of stdout, and only then
hands the block a `StringIO`. Ruby's `rb_io_popen` (`vendor/ruby/v3.3.11/io.c:7968-7983`)
yields a live pipe IO whose `pid` is the running child, and waits for it only when the block
returns.

Campfire's `TimeLimitedVideoPreviewer#capture`
(`vendor/campfire/v1.5.13/lib/rails_ext/time_limited_video_previewer.rb:8-25`) wraps
`IO.copy_stream(out, to)` in `Timeout.timeout(TIME_LIMIT)` and calls
`Process.kill :KILL, out.pid`, so in trails the limit never fires: the
`examples/campfire/test/models/message/attachment.test.ts` test "creating a message gives up
on a video preview that takes longer than the time limit" waits the full 5 seconds of the
stubbed ffmpeg and times out. It is parked as `it.skip`.

ActiveStorage's previewer `capture` (`packages/activestorage/lib/previewer.ts`) and the video
and audio analyzers call `IO.popen` too, and read the port with the synchronous
`IO.copyStream`, so a streaming port changes them as well.

## Acceptance criteria

- `IO.popen`'s block form yields a pipe IO over the running child, with `pid`, and sets `$?`
  once the block returns, as `rb_io_popen` does.
- `IO.copyStream` reads that pipe as it fills, so a `Timeout.timeout` around it fires.
- The previewers and analyzers still pass their tests.
- The Campfire time-limit test is un-skipped and passes on CI (ffmpeg installed).
