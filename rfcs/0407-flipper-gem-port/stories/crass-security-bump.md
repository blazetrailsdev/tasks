---
title: "html-sanitizer: bring the crass port from 1.0.6 to 1.0.10"
status: in-progress
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-sanitize
packages: ["html-sanitizer"]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11745
claim: "2026-12-23T04:44:27Z"
assignee: "crass-security-bump"
blocked-by: null
closed-reason: null
---

## Context

sanitize 7.0.4 requires `crass ~> 1.0.9`; trails vendors 1.0.6, the version
Rails' lockfile resolves. Releases 1.0.7 to 1.0.10 are mostly tokenizer
security fixes (for example GHSA-pq4g-8rxf-4g29 and GHSA-r354-rvfx-wqvc), so
loofah's CSS scrubbing in trails gains them too. loofah asks for
`crass ~> 1.0.2`, so the bump is compatible. RFC Open question 6.

## Acceptance criteria

- [ ] `vendor/sources.ts` pins `crass` at `v1.0.10`, with a comment saying why
      it differs from Rails' lockfile.
- [ ] `packages/html-sanitizer/lib/crass/**` matches 1.0.10; crass's own tests
      and the loofah and rails-html-sanitizer suites pass.
