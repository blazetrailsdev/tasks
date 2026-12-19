---
title: "Reading a blob attribute through Attached::One starts an unawaited blob load"
status: draft
updated: 2026-12-19
rfc: "0298-activestorage"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ActiveStorage::Attached::One` delegates missing methods to its attachment
(`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/attached/one.rb:27`,
`delegate_missing_to :attachment, allow_nil: true`), and `Attachment` delegates
to its blob (`vendor/rails/v8.1.4.1/activestorage/app/models/active_storage/attachment.rb:33`,
`delegate_missing_to :blob`). In Ruby, reading `message.attachment.filename`
loads the blob synchronously.

In trails, reading `filename` through `One` after `await one.load()` reaches an
unloaded `blob` association. Its reader starts the `Blob` load and does not
await it, so the query keeps running after the caller has moved on. In a
playground tab, without AsyncLocalStorage, that background load overlapped the
next query in chat's `Room::PushMessageJob` ("Overlapping async context
scopes"). trails#11556 works around it in chat's `Message#plainTextBody`
(`examples/chat/app/models/message.ts`) by awaiting the blob before
`filename` is read.

## Acceptance criteria

- Reading a delegated blob attribute (`filename`, `contentType`, `byteSize`)
  through `One` / `Attachment` either needs no load that outlives the call
  (for example, `One#load` also loads the attachment's blob, as Rails' eager
  `includes(..._attachment: :blob)` shapes do), or raises instead of starting
  an unawaited load.
- Chat's `await (this.attachment.attachment ...)?.blob` in `plainTextBody` is
  removed, and `Room::PushMessageJob` for an upload still performs in a tab.
