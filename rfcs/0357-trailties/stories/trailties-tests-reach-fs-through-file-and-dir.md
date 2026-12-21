---
title: "trailties tests reach the filesystem through File/Dir, not node:fs"
status: draft
updated: 2026-12-21
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11671 moved trailties' `getFs()` / `getPath()` calls onto ruby-compat's `File` / `Dir` / `FileUtils`, but 43 test files under `packages/trailties/test` still import Node built-ins directly (`node:fs`, `fs`, `node:path`, `node:os`), e.g. `test/commands/destroy.trails.test.ts:24-46` (`fs.mkdtempSync`, `fs.writeFileSync`, `fs.readdirSync`), `test/code-statistics.test.ts:11-74`, `test/code-statistics-calculator.test.ts:13-29`, `test/generators.trails.test.ts:57-63`, `test/commands/db.test.ts`. Rails' tests spell the same steps through `File` / `Dir` / `FileUtils` / `Dir.mktmpdir` (`vendor/rails/v8.1.4.1/railties/test/isolation/abstract_unit.rb`, `test/commands/*_test.rb`). Find them with `grep -rl 'node:fs"\|from "fs"\|node:path"\|node:os"' packages/trailties/test`.

## Acceptance criteria

- [ ] No file under `packages/trailties/test` imports `node:fs`, `fs`, `fs/promises`, `node:path`, `path` or `node:os`; each call uses the `File` / `Dir` / `FileUtils` member its Rails test line uses (`Dir.mktmpdir`, `FileUtils.rm_rf`, `File.write`, `File.join`).
- [ ] The touched trailties tests stay green; no test name changes.
- [ ] Sized to the LOC ceiling: if it does not fit one PR, file the remainder as its own story before opening the PR.
