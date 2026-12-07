---
title: "trailmap: /releases lists v* tags whose publish failed, from GitHub"
status: draft
updated: 2026-12-07
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`/releases` (trailmap#260) lists npm's releases: each version of
`@blazetrails/trails` (`app/models/release.ts`, `releasesFrom`). A `v*` tag
whose release.yml publish failed is on GitHub but not on npm, so it is not
listed, and nor is its failed release.yml run. trailmap has no GitHub API
client, which is why the story was narrowed to this (tasks#411). The run
page links a failed run's tag and release.yml runs, but only while ringo
still lists the run.

## Acceptance

- `/releases` lists every `v*` tag of blazetrailsdev/trails, merging npm's
  versions with GitHub's tags; a tag npm lacks shows as "not published", with
  its release.yml run's conclusion and link.
- The GitHub read is cached like `npmCatalog` (stale fallback, one source
  failing never blanks the other) and tested against a stand-in API.
- Unauthenticated GitHub allows 60 requests/hour: use a token from settings,
  or one request for the tags and one for release.yml's runs, cached.
