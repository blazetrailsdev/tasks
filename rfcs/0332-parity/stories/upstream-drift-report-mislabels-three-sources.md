---
title: "Upstream drift report: do not call unpinned changes empty, hold mime-types-data, skip paper-trail 999.9.9"
status: draft
updated: 2026-12-31
rfc: "0332-parity"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The weekly "Upstream drift" report (trails#11774, written by `pnpm deps:drift`) misstates three things. Someone who acts on the row would do the wrong work.

1. **`empty` hides changed bodies.** `labelOf` (`scripts/deps/dry-runs.ts:103`) answers `empty` when there are no seed rows and no red gates. The report also records `unpinnedChanged`, the changed upstream bodies no pin covers, and the label does not read it. ruby-jwt v3.3.1 to v3.3.2 is labelled `empty` with `unpinnedChanged: 7` and 75 new tests, and that release changes how HMAC keys, `iss` and `sub` are checked (Actions run 52316950747, `ruby-jwt-v3.3.1-v3.3.2.2026-12-28.json`).
2. **`mime-types-data` is offered as a bump.** `vendor/sources.ts:1431-1433` pins `v3.2023.0808` because mini_mime v1.1.5's `lib/db` was built from it, so `test_full_parity_with_mime_types` compares like with like. `holdOf` (`scripts/deps/drift.ts`) knows only the Rails and Campfire locks and the MRI pin, so the row sits under "newer tag" and has used one of the five weekly dry runs.
3. **paper-trail's major is `999.9.9`.** That is a tag in the upstream repo, not a release: RubyGems' newest paper_trail is 17.1.0. `newerTags` accepts it because `tagVersion` treats an optional `v` as no prefix.

Story `dry-run-report-counts-upstream-changes-outside-lib` covers a different gap in the same label: changes outside `libPath`.

This is repository tooling with no Rails counterpart.

## Acceptance criteria

- A report with `unpinnedChanged` above zero is never labelled `empty`, and the issue shows the count. A test covers the ruby-jwt numbers.
- `mime-types-data` is listed as held, with the mini_mime reason, and gets no dry run while mini_mime stays at v1.1.5.
- paper-trail's `999.9.9` tag is in neither the report nor the dry-run queue, and paper-trail's real tags still are.
- The bare and `v`-prefixed tag shapes the current tests cover (`1.13.1` to `v1.13.2`) still match.
