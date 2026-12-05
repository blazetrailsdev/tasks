---
title: "Security: a root SECURITY.md, private vulnerability reporting, and a per-package SECURITY.md"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: packaging
packages: ["scripts"]
deps: [launch-package-readiness-gate]
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § 4 item 4. There is no `SECURITY.md` anywhere in the repo. Upstream advisories matter here specifically: the `v8.0.5.2` bump (RFC 0191) was 20 commits of Rails security fixes, and a trails port can carry the same bug.

## Acceptance criteria

- [ ] Root `SECURITY.md`: report through GitHub private vulnerability reporting (enabled on the repo), the supported versions (the launch line only), a response target, and the upstream-advisory procedure: each Rails or gem GHSA is checked against its ported counterpart and answered with a trails advisory or a "not affected" note.
- [ ] Each package's `SECURITY.md` links the root policy and names the upstream advisory source it follows (the gem's GitHub advisories, or Rails').
- [ ] The readiness gate reports the column green.
