---
title: "Add an on-demand lint:rewritten command so the rebase fallback is not a hand-assembled pipeline"
status: ready
updated: 2026-07-30
rfc: "0332-parity"
packages: [scripts]
cluster: null
deps: []
deps-rfc: []
est-loc: 40
priority: 10
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The command exists: `parity lint:rewritten merge` (`packages/parity/lib/commands.ts:46`) lints the files that `ORIG_HEAD..HEAD` moved, with the same script the git hooks use. CONTRIBUTING.md does not know about it. Its "Manual fallback" (`:196-211`) still gives a hand-written `git diff | xargs eslint` pipeline, with its own copy of the extension list and the empty-input guard.

## Acceptance criteria

- The manual fallback in CONTRIBUTING.md uses the command, and the inline pipeline is gone.
- Step 2 there, which reads each changed file again against the new base, stays.
