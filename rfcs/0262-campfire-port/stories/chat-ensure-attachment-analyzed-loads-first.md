---
title: "chat-ensure-attachment-analyzed-loads-first"
status: in-progress
updated: 2026-12-20
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: trails#11634
claim: "2026-12-20T19:41:36Z"
assignee: "chat-ensure-attachment-analyzed-loads-first"
blocked-by: null
closed-reason: null
---

# Chat: Message::Attachment#ensure_attachment_analyzed loads the attachment before asking attached?

## Context

`examples/chat/app/models/message/attachment.ts` `ensureAttachmentAnalyzed` calls `this.attachment.isAttached()` without awaiting `this.attachment.load()`. Upstream is `attachment.analyze if attachment.attached?` (`vendor/campfire/v1.5.13/app/models/message/attachment.rb`, `ensure_attachment_analyzed`). Outside a transaction the attachment happens to be loaded by the create path, so this works. Inside `Message.transaction { Message.create_with_attachment!(...) }` it raises "attached? needs attachment's attachment loaded; `await attachment.load()` first" for a text-only message. Found while writing `examples/chat/db/seeds.ts` (trails#11568). `plainTextBody` and `contentType` in `message.ts` already await `attachment.load()` first.

## Acceptance criteria

- [ ] `ensureAttachmentAnalyzed` awaits `this.attachment.load()` before `isAttached()`, keeping upstream's single guard
- [ ] A test creates a message without an attachment through `createWithAttachmentBang` inside a transaction, and it does not raise
