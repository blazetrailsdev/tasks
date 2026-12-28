---
title: "Attachment#variant loads or names its unloaded blob"
status: draft
updated: 2026-12-28
rfc: "0298-activestorage"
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

`Attachment#variant` calls `(this.blob as AttachedBlob).variant(...)` (`packages/activestorage/lib/app/models/active-storage/attachment.ts:87-90`). When the attachment is loaded and its blob is not, `this.blob` is a Promise, so the call raises `TypeError: this.blob.variant is not a function`.

The documented fix leads there: with nothing loaded, `One#loadedAttachment` raises "`variant needs coverImage's attachment loaded; await coverImage.load() first.`" (`packages/activestorage/lib/attached/one.ts:102-110`), but `load()` awaits only the attachment, and it is tagged `@internal`. Seen while running `examples/homepage` for trails#11983 with `<% await post.coverImage.load(); %>` before `imageTag(post.coverImage.variant(...))`. `Post.withAttachedCoverImage()` avoids it, because it preloads the blob.

Rails: `vendor/rails/v8.1.4.1/activestorage/app/models/active_storage/attachment.rb:82-85` is `blob.variant(transformations)`, and `blob` loads itself.

## Acceptance criteria

- The converged shape: after the await the message asks for, `variant` (and the other members that read `blob` synchronously, such as `preview` and `representation`) reaches a loaded blob and returns what Rails returns.
- With the blob not loaded, they raise a message naming what to await, never a `TypeError`.
- The message does not name an `@internal` member.
- A test covers an attachment loaded without its blob, and fails before the fix.
