---
title: "ActiveStorage::Attached::One keeps every overload of a method it delegates"
status: in-progress
updated: 2026-12-31
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12115
claim: "2026-12-31T12:29:48Z"
assignee: "attached-one-keeps-the-overloads-it-delegates"
blocked-by: null
closed-reason: null
---

## Context

`ActiveStorage::Attached::One` delegates what it lacks to its attachment, and the attachment to its blob (`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/attached/one.rb:27`, `delegate_missing_to :attachment, allow_nil: true`; `vendor/rails/v8.1.4.1/activestorage/app/models/active_storage/attachment.rb:33`, `delegate_missing_to :blob`). So `user.avatar.download` answers what `Blob#download` does (`activestorage/app/models/active_storage/blob.rb:297`), or `nil` with no attachment.

trails types those members with the mapped type `AllowNil` in `packages/activestorage/lib/attached/one.ts:27-31`. It infers `(...args: infer A) => infer R`, and TypeScript infers from the last overload alone. `Blob#download` has three (`packages/activestorage/lib/app/models/active-storage/blob.ts:470-472`), so on a `One`:

- `await user.avatar.download()` is `void | Uint8Array | null`, where `await blob.download()` is `Uint8Array`.
- `await user.avatar.download((chunk) => …)` is the same union, where the blob's is `void`.

Callers work around it by intersecting the blob's own signature: `Pick<Blob, "download"> & One` in `packages/actionmailbox/lib/app/models/action-mailbox/inbound-email.ts:31`, and `One & Pick<Blob, "download">` in `packages/activestorage/lib/app/models/active-storage/variant-with-record.ts`. trails#12100 added the third overload, which made the call without a block compile.

## Acceptance criteria

- [ ] A delegated member of `One` keeps every overload of the method it reaches, each allowing `null`: `await user.avatar.download()` is `Uint8Array | null`.
- [ ] The intersection in `inbound-email.ts` is removed, or the PR says why the mailbox still needs it.
- [ ] `packages/activestorage/dx-tests/virtualized/attached.test-d.ts` asserts the types of `user.avatar.download()` with and without a block.
- [ ] Types only: nothing changes at run time, and no `any` is added.
