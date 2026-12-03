---
title: "POST /audits with no writtenAt drops a second pass posted in the same second"
status: in-progress
updated: 2026-12-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trailmap#236
claim: "2026-12-02T23:16:58Z"
assignee: "a-same-second-audit-post-is-answered-as-a-replay-and-dropped"
blocked-by: null
closed-reason: null
---

Surfaced by trailmap#230.

`POST /audits` with no `writtenAt` stamps the report with the current time cut to the second (`app/controllers/audit-reports-controller.ts:72`, `rails/app/controllers/audit_reports_controller.rb` `Time.current.change(usec: 0)`). The lookup that makes the import re-runnable (`:85-88`, `Audit.findBy({ repo, slug, written_at })`) then matches a report the same `(repo, slug)` posted earlier in that second, and answers 200 with the first report's id. The second body is discarded, and the caller is told `pass` N of N as if it were stored.

Since #230 a slug posted again is the next pass of the audit, so two posts under one slug are the expected case, not a replay.

Expected: a post that gave no `writtenAt` is never treated as a replay of an existing report. The replay answer (200, existing id) is for a caller that named the `writtenAt` itself, which is what `scripts/import-reports.ts` does. The param `<slug>-<stamp>.<format>` stamps whole seconds and the unique index is `(repo, slug, written_at)` (`db/schema.ts:53`), so the fix has to give the second post its own second or answer a 409, not store a second row at the same stamp.

## Acceptance

- Two posts of one `(repo, slug)` with different bodies and no `writtenAt`, inside one second, either store two passes with distinct ids or the second is refused with an error; neither answers 200 with the first one's id.
- A post that repeats an explicit `writtenAt` still answers 200 with the existing id.
- Same behaviour and a test in both apps (`test/controllers/audit-reports.test.ts`, `rails/test/controllers/audit_reports_test.rb`).
