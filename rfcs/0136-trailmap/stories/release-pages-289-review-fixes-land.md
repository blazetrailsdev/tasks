---
title: "The review fixes for trailmap#289 land"
status: draft
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 330
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

**Repo:** trailmap. trailmap#289 merged (3bff08c2) before its review round landed. The fixes are written, on the pushed branch `release-pages-review-fixes` (1e270c9c, one commit on top of that merge). The release tests, typecheck and lint pass on it locally; the full suite has not run. Lines below are at 3bff08c2.

On main today:

- **Hand tag on a refused commit** (`app/controllers/releases-controller.ts:265`): when a runner died before `::release-sha` and its PR merged later, the merge commit `followOnGithub` finds is not returned. `tagRefusal` is skipped, and "Tag & push by hand" is offered on a commit `release-tag.yml` refused.
- **Cancel does not stop Start** (`app/assets/javascripts/releases.js:91`): closing the New release dialog during "Checking main again…" still posts `release/start`.
- **Start without main's CI** (`release-live.js` `loadPlan`): if the second read of the plan fails, or GitHub did not give main's CI, the release starts anyway.
- **"Ready to merge" on a moved head** (`releases-controller.ts`, `mergeBlockers`): while ringo waits at Merge, the PR's current head and its checks are not read. A fix pushed after the smoke test still reads as ready.
- **Two buttons for one action**: a failed `rc-publish` or `bump` with the PR open shows both "Retry" and "Run … again", and Retry has no force-push warning.
- **"The PR is still open" on a tag run** (`app/models/release.ts` `runBadge`): a tag run starts after the merge.
- **A tag run that ended before `::release-sha`** never follows the tag or the publish, though its page polls for a day.
- **"running" for a run that failed with no failed step**, which ringo sends when its pane is interrupted.
- **The stale-pin note** is hidden for a day on a published release whose run did not log Publish, and that page polls for nothing.

## Acceptance criteria

- The branch is rebased on main and opened as a PR, with screenshots of the run page and the dialog.
- Each item above is fixed on main, with the tests the branch adds.
- The PR body states the GitHub requests a waiting run page makes: the branch adds two a minute at Merge, for the PR and its head's checks.
- The deployed trailmap has `GH_TOKEN` set, or docs/deploy.md says `/releases` needs it. Without one GitHub allows 60 requests an hour, and an open tab on a stalled release alone makes about six a minute.
