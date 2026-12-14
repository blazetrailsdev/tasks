---
title: "IO.popen takes the chdir option"
status: in-progress
updated: 2026-12-13
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11410
claim: "2026-12-13T21:46:04Z"
assignee: "campfire-script-and-performance-tests"
blocked-by: null
closed-reason: null
---

## Context

`IO.popen` takes the `chdir:` option of `rb_execarg_extract_options` (`vendor/ruby/v3.3.11/process.c:2215-2221`), the directory the child starts in. `packages/ruby-compat/lib/io.ts` `IO.popen` accepts only `err`, and the `popen` / `popenStream` members of `packages/ruby-compat/lib/child-process-adapter.ts` have no `chdir` parameter. `capture3` and `popen3` in the same adapter already take one.

Campfire's "the escape hatch boots without a policy" passes it: `IO.popen({...}, ["bin/rails", "runner", ...], chdir: Rails.root, err: File::NULL, &:read)` (`vendor/campfire/v1.5.13/test/integration/content_security_policy_test.rb:130-135`). The port, `examples/chat/test/integration/content-security-policy.test.ts`, runs `bin/trails` by its absolute path and inherits the test runner's directory.

## Acceptance criteria

- `IO.popen` takes `chdir` in its options and hands it to both adapter members, with a test that the child's working directory is the one given, for the block and the blockless form.
- The Campfire test passes `chdir: Trails.root()` and the relative `bin/trails`, as upstream does.
