---
title: "Flake: config-root parity test fails with ENOENT writing rails-api.json"
status: done
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11355
claim: "2026-12-11T15:58:01Z"
assignee: "ar-shard2-oom-reconnect-recursion-burst"
blocked-by: null
closed-reason: null
---

## Context

Repo Checks failed once on trails#11276 at `6377138405` (run 48175708162, job 147868368293) in a test the PR does not touch:

`packages/parity/test/api-compare/config-root.test.ts` > "parity api over a loaded config root" > "compares the fixture gem against its port"

```text
Error: Command failed: ruby .../packages/parity/lib/api-compare/extract-ruby-api.rb
extract-ruby-api.rb:6089:in `write': No such file or directory @ rb_sysopen - /tmp/parity-config-root-KLgnEU/parity/output/rails-api.json (Errno::ENOENT)
```

It was the only failure in the job (1 failed, 5983 passed), it passed twice in a row locally on the same commit, and the next CI run on the branch was green with no change to parity code.

What is known:

- `extract-ruby-api.rb:6088-6089` writes `ENV.fetch("RUBY_API_OUTPUT_PATH", File.join(OUTPUT_DIR, "rails-api.json"))` with `File.write` and does not create the parent directory.
- The test's `beforeAll` (`config-root.test.ts:16-26`) copies the fixture to a `mkdtemp` root and sets `outputDir = <root>/parity/output`, but never creates it; it relies on `parityApi([], root)` creating the directory before the Ruby extractor runs.
- The cause was not established. Candidates: the directory is created by a step that can run after (or concurrently with) the Ruby extractor, or another test in the same Vitest run removes a `parity-config-root-*` temp root.

## Acceptance criteria

- The cause of the missing `parity/output` directory is identified (which step creates it, and why it can be absent when `extract-ruby-api.rb` writes).
- The directory is guaranteed to exist before the extractor writes, at the step that owns the output path, so the test cannot fail this way.
- `pnpm vitest run packages/parity/test/api-compare/config-root.test.ts` passes, including when run alongside the rest of `packages/parity`.
