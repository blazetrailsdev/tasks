---
title: "release-run-page-says-when-the-runner-is-gone"
status: done
updated: 2026-12-18
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 70
pr: trailmap#279
claim: "2026-12-18T18:30:15Z"
assignee: "release-run-page-renders-terminal-output-cleanly"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin (`app/models/release-github.ts`).

## Context

On alpha0.14 the trailmap bump failed at 16:54 UTC. `bump_trailmap … || exit 1` ended ringo's runner, and `releases.json` recorded `status: failed`. For the next two hours the run page said:

- the header said **running**, because status follows the open release PR;
- CI said "**red, being worked**", because `release-github.ts:185` sets that note for any red check.

No agent existed. The runner had exited before it could spawn one. The operator fixed the red check by hand. When asked how to finish, there was nothing to resume or re-attach.

## Acceptance criteria

- The page shows the runner's own state (alive, or exited with code and error) separately from the PR's state. For example: "runner stopped at bump 16:54 (trailmap could not install…) · PR open, CI red".
- "being worked" appears only when the log has a `::release-agent` marker for the current head, and it links that agent's pane or PR.
- When the runner has exited and the PR is still open, the page tells the operator what is left to them ("merge when green; tag and publish follow on GitHub"). If ringo offers a resume, the page shows a "Resume run" action.
- The runner's error banner is cleared or marked superseded when the PR head moves past the rc it names. alpha0.14's page kept showing the error for `-rc.g12e7c23` after `-rc.g16ebd7d` had been published.
