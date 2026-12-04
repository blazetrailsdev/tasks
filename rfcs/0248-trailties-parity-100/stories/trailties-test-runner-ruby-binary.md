---
title: "trailties: port or rule the test_runner tests that run Ruby directly"
status: in-progress
updated: 2026-12-04
rfc: "0248-trailties-parity-100"
cluster: test-ports
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11119
claim: "2026-12-04T21:56:47Z"
assignee: "mount-warden-manager-in-trails-middleware"
blocked-by: null
closed-reason: null
---

## Context

These `vendor/rails/v8.0.5.2/railties/test/application/test_runner_test.rb` tests depend on running Ruby directly. They are Miss on trails main `5bb6d51256`:

- `:741` run app without rails loaded
- `:1041` running with ruby gets test env by default
- `:1058` running with ruby can set env via cmdline
- `:1120` warnings option (`-w` / `$VERBOSE`)

Each has a possible Node analogue: `node <file>` / `tsx` for "with ruby", and `--trace-warnings` /
`process.emitWarning` for `-w`. Port the analogue when it tests the same behaviour.

**Option to stay unported.** If a test has no faithful Node analogue (for example, "without rails
loaded" relies on `require` order that ESM cannot reproduce), get an operator ruling and park it
`PERMANENT-SKIP:` naming a CLAUDE.md section. Record the ruling in that section.

## Acceptance criteria

- [ ] Each test is ported and passing, or parked `PERMANENT-SKIP:` after an operator ruling.
- [ ] No Miss left for these four rows in `pnpm parity:test -- --package trailties`.
