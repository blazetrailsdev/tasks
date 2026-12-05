---
title: "actions/cache logs DEP0040 and DEP0169 deprecation warnings in CI"
status: in-progress
updated: 2026-12-05
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11165
claim: "2026-12-05T19:09:25Z"
assignee: "actionmailbox-postmark-ingress-secret-key-base-flake"
blocked-by: null
closed-reason: null
---

## Context

The `actions/cache@v4` step in CI logs two Node deprecation warnings. Seen in run 46698745306, job "Playground smoke (webkit)" (trails#10969), in the step that restores `ms-playwright-v1-webkit-Linux-1.60.0` (`.github/workflows/ci.yml:1221`):

```text
(node:2439) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
(node:2439) [DEP0169] DeprecationWarning: `url.parse()` behavior is not standardized and prone to errors that have security implications. Use the WHATWG URL API instead.
```

The warnings come from code bundled inside the action, not from trails. The workflows reference `actions/cache@v4` 8 times, plus one SHA-pinned `actions/cache@0057852bfaa89a56745cba8c7296529d2fc39830 # v4`. The warnings did not fail that job, which timed out separately. They do add noise to every failure log, which makes the real cause of a red run harder to find.

## Acceptance criteria

- Find the `actions/cache` release, if there is one, that no longer emits DEP0040 / DEP0169 (for example v5). Move every `actions/cache` reference under `.github/` to it, with the SHA-pinned one re-pinned to the matching release commit.
- If no release fixes it, record the upstream issue in this story and close it with `FALSIFIED:` rather than silencing the warnings through `NODE_OPTIONS`.
- After the change, a CI run's cache steps log neither warning.
