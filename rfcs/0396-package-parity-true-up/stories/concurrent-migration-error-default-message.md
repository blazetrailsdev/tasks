---
title: "ConcurrentMigrationError uses Rails' DEFAULT_MESSAGE"
status: in-progress
updated: 2026-12-23
rfc: "0396-package-parity-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11732
claim: "2026-12-23T00:24:39Z"
assignee: "concurrent-migration-error-default-message"
blocked-by: null
closed-reason: null
---

## Context

`ConcurrentMigrationError` raises a different message from Rails and inlines the default instead of naming it.

Rails (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/migration.rb`, `class ConcurrentMigrationError`):

```ruby
DEFAULT_MESSAGE = "Cannot run migrations because another migration process is currently running."
RELEASE_LOCK_FAILED_MESSAGE = "Failed to release advisory lock"

def initialize(message = DEFAULT_MESSAGE)
  super
end
```

trails (`packages/activerecord/lib/migration.ts:218-225`): the default is the literal `"Cannot run migrations because another migration is currently running."`, which drops the word "process", and there is no `DEFAULT_MESSAGE`. It is raised at `migration.ts:1780`.

## Acceptance criteria

- `ConcurrentMigrationError.DEFAULT_MESSAGE` exists with Rails' exact string, and the constructor's `message` parameter defaults to it.
- A test asserts the default message and fails on the current code.
