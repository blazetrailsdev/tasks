---
title: "Declarations spelled snake_case converge to camelCase"
status: in-progress
updated: 2026-12-08
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11251
claim: "2026-12-08T10:59:40Z"
assignee: "naming-shape-invented-leading-underscore"
blocked-by: null
closed-reason: null
---

## Context

`enroll-naming-shape-all-packages` enrolled every package directory in `enrollment.namingShape` (`parity.config.ts`). The gate (`packages/parity/lib/api-compare/lint-naming-shape.ts`) only stops debt rising per changed file, so existing debt is held, not converged. `pnpm parity:api:naming-shape --list` reports these 63 rows (`package/file:line name (Ruby counterpart)`) for CLAUDE.md § "A `?` or `_` in a name" rule 4: snake_case in a declaration name is debt; rename to the camelCase Rails name (CLAUDE.md § "Casing is translated, never mirrored").

The per-package `<package>-surfaced-deviations` buckets do not exist for most of these packages, so the debt is filed here.

```text
activestorage/app/models/active-storage/attachment.ts:32 blob_id (no Rails counterpart)
activestorage/app/models/active-storage/blob.ts:79 service_name (no Rails counterpart)
activestorage/app/models/active-storage/blob.ts:80 content_type (no Rails counterpart)
activestorage/app/models/active-storage/blob.ts:81 byte_size (no Rails counterpart)
activestorage/app/models/active-storage/blob.ts:90 content_typePreviouslyChanged (no Rails counterpart)
activestorage/app/models/active-storage/blob.ts:92 service_nameChanged (no Rails counterpart)
activestorage/app/models/active-storage/variant-record.ts:11 variation_digest (no Rails counterpart)
actionmailbox/app/models/action-mailbox/inbound-email.ts:35 updated_at (no Rails counterpart)
actionmailbox/app/models/action-mailbox/inbound-email.ts:37 message_id (no Rails counterpart)
actionmailbox/app/models/action-mailbox/inbound-email.ts:38 message_checksum (no Rails counterpart)
nokogiri/css/parser.ts:115 Racc_arg (no Rails counterpart)
nokogiri/css/parser.ts:139 Racc_token_to_s_table (no Rails counterpart)
nokogiri/css/parser.ts:150 Racc_debug_parser (no Rails counterpart)
i18n/gettext/po-parser.ts:97 Racc_arg (no Rails counterpart)
i18n/gettext/po-parser.ts:115 Racc_token_to_s_table (no Rails counterpart)
i18n/gettext/po-parser.ts:121 Racc_debug_parser (no Rails counterpart)
solid-queue/batch-execution.ts:10 batch_id (no Rails counterpart)
solid-queue/batch.ts:50 active_job_batch_id (no Rails counterpart)
solid-queue/batch.ts:52 total_jobs (no Rails counterpart)
solid-queue/batch.ts:53 completed_jobs (no Rails counterpart)
solid-queue/batch.ts:54 failed_jobs (no Rails counterpart)
solid-queue/batch.ts:55 enqueued_at (no Rails counterpart)
solid-queue/batch.ts:56 finished_at (no Rails counterpart)
solid-queue/batch.ts:57 failed_at (no Rails counterpart)
solid-queue/batch.ts:58 on_finish (no Rails counterpart)
solid-queue/batch.ts:59 on_success (no Rails counterpart)
solid-queue/batch.ts:60 on_failure (no Rails counterpart)
solid-queue/batch/callbacks.ts:19 on_finish (no Rails counterpart)
solid-queue/batch/callbacks.ts:20 on_success (no Rails counterpart)
solid-queue/batch/callbacks.ts:21 on_failure (no Rails counterpart)
solid-queue/batch/status.ts:10 finished_at (no Rails counterpart)
solid-queue/batch/status.ts:11 failed_at (no Rails counterpart)
solid-queue/batch/status.ts:12 enqueued_at (no Rails counterpart)
solid-queue/batch/status.ts:13 total_jobs (no Rails counterpart)
solid-queue/blocked-execution.ts:14 concurrency_key (no Rails counterpart)
solid-queue/blocked-execution.ts:15 expires_at (no Rails counterpart)
solid-queue/claimed-execution.ts:37 process_id (no Rails counterpart)
solid-queue/execution.ts:22 job_id (no Rails counterpart)
solid-queue/execution.ts:23 queue_name (no Rails counterpart)
solid-queue/job.ts:41 queue_name (no Rails counterpart)
solid-queue/job.ts:42 class_name (no Rails counterpart)
solid-queue/job.ts:45 active_job_id (no Rails counterpart)
solid-queue/job.ts:46 scheduled_at (no Rails counterpart)
solid-queue/job.ts:47 finished_at (no Rails counterpart)
solid-queue/job.ts:48 concurrency_key (no Rails counterpart)
solid-queue/job.ts:96 batch_id (no Rails counterpart)
solid-queue/job/batchable.ts:21 batch_id (no Rails counterpart)
solid-queue/job/batchable.ts:22 finished_at (no Rails counterpart)
solid-queue/job/concurrency-controls.ts:40 class_name (no Rails counterpart)
solid-queue/job/concurrency-controls.ts:41 concurrency_key (no Rails counterpart)
solid-queue/job/executable.ts:85 finished_at (no Rails counterpart)
solid-queue/job/schedulable.ts:37 scheduled_at (no Rails counterpart)
solid-queue/pause.ts:6 queue_name (no Rails counterpart)
solid-queue/process.ts:17 last_heartbeat_at (no Rails counterpart)
solid-queue/process.ts:18 supervisor_id (no Rails counterpart)
solid-queue/recurring-execution.ts:12 task_key (no Rails counterpart)
solid-queue/recurring-execution.ts:13 run_at (no Rails counterpart)
solid-queue/recurring-task.ts:34 class_name (no Rails counterpart)
solid-queue/recurring-task.ts:36 queue_name (no Rails counterpart)
solid-queue/scheduled-execution.ts:17 scheduled_at (no Rails counterpart)
solid-queue/semaphore.ts:14 expires_at (no Rails counterpart)
solid-cable/message.ts:20 created_at (no Rails counterpart)
solid-cable/message.ts:21 channel_hash (no Rails counterpart)
```

## Acceptance criteria

- Every row above is gone from `pnpm parity:api:naming-shape --list`, each fixed per the rule cited above.
- Renamed members keep every caller and test compiling; `pnpm parity:changed` is green for each touched package.
- Split into per-package PRs within the LOC ceiling; each PR names this story.
