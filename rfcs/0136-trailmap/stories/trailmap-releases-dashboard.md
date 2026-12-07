---
title: "trailmap: /releases dashboard that shows and drives trails releases"
status: in-progress
updated: 2026-12-07
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trailmap#260
claim: "2026-12-07T21:16:12Z"
assignee: "trailmap-releases-dashboard"
blocked-by: null
closed-reason: null
---

## Context

trails releases (`release:bootstrap`, `release:version`, the release PR, its CI,
the merge, `release-tag.yml`, `release.yml`) are run by hand from a terminal.
The operator wants a `/releases` page in trailmap that shows every release and
drives a new one. Mockup (chosen: option A with C's timeline):
<https://claude.ai/artifact/U3NP9F6kF2hVj928L7BKLt>

The run itself happens on ringo, in a tmux window, the way a dokku deploy does
(`webhook/deploys.go`); that runner is `ringo-release-runner`. This story is the
trailmap side.

## Acceptance

- `/releases`: every release npm has (a version of `@blazetrails/trails`),
  newest first, with its tag, commit sha, publish date, release PR, a link to
  its release.yml runs (filtered to its tag), how many public packages it
  carried and which were new. The full package list is on the release's page.
  trailmap has no GitHub API client, so a `v*` tag whose publish failed is not
  listed: such a tag is a failed release.yml run, visible from the run page
  of the release that pushed it.
- `/releases/:version`: a vertical timeline (pre-flight, bootstrap, release PR,
  CI, merge, tag, publish) with each step's state, a live log of the ringo
  pane, and every npm `auth/cli` login URL the running step printed shown as
  a button, for as long as that step runs.
- "New release" proposes the next alpha and POSTs ringo's `release/start`
  through the fleet control allowlist; a release in flight is linked from the
  index.
- Without ringo's runner the page still renders history and says the runner
  is unavailable.
- trailmap only: no `rails/` twin; recorded in `rails/DEVIATIONS.md`.
