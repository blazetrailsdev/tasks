---
title: "broadcastsTo awaits an unloaded association before naming its stream"
status: draft
updated: 2026-12-28
rfc: "0360-turbo"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`broadcastsTo(stream)` and `broadcastsRefreshesTo(stream)` read the stream with `rbFSend(this, stream)` and pass the result on without awaiting it (`packages/turbo/lib/app/models/concerns/turbo/broadcastable.ts:49,59,65,93`). When `stream` names an association that is not loaded, trails' singular reader returns a Promise (`packages/activerecord/lib/associations/singular-association.ts:108-115`). `streamNameFrom` (`packages/turbo/lib/app/channels/turbo/streams/stream-name.ts:29-37`) then calls `toGidParam` / `toParam` on that Promise, so the stream name does not match the one a page subscribes to with `turboStreamFrom(await post.author)`. Found by reading in review of trails#11983; not yet reproduced by a test.

Rails: `vendor/turbo-rails/v2.0.23/app/models/concerns/turbo/broadcastable.rb:184-186,210` pass `stream.try(:call, self) || send(stream)`, and `send` returns the record itself. `app/channels/turbo/streams/stream_name.rb:24-28` names the stream from its `to_gid_param`.

## Acceptance criteria

- The converged shape: each callback awaits `rbFSend(this, stream)` (and a callable stream's result) before it broadcasts, so the streamable is the record, as in Rails.
- A test with the association unloaded shows that create, update, destroy and refresh each broadcast to the stream named by the record's `toGidParam`. It fails before the fix.
