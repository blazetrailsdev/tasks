---
title: "ringo-release-pushes-without-admin-bypass"
status: blocked
updated: 2026-12-17
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: "needs the operator to choose and provision ringo's push credential (GitHub App or deploy key) and change ruleset 29608709's bypass actor; on 2026-12-17 the only bypass actor is still the admin role"
closed-reason: null
---

**Repo:** btwebooks (ringo's GitHub credentials) and trails' repository settings.

## Context

alpha0.14's Push step was green, but its log said:

```text
remote: Bypassed rule violations for refs/heads/release/v0.1.0-alpha0.14:
remote: - Cannot create ref due to creations being restricted.
```

The "release branches" ruleset (29608709, from `release-branch-publish-is-protected`) restricts creating, updating, deleting and force-pushing `refs/heads/release/v*`. Its only bypass actor is the repo-admin role, set to "always". ringo succeeds only because it pushes as an admin. A retry also force-pushes the branch. The operator noticed the "violation" line on a green step and had to ask what it meant.

## Acceptance criteria

- ringo pushes release branches as a dedicated actor (a GitHub App or deploy key) that is listed by name as the ruleset's bypass actor. Admin bypass is no longer what makes it work.
- A non-admin, non-runner push to `release/v*` is still refused, checked once by hand and recorded in the PR.
- The run page doesn't show an expected bypass as a violation: either the line is filtered, or it gets a note ("ringo is the release branches' bypass actor").
