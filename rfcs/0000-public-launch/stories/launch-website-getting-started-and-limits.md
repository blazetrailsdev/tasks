---
title: "Website: timed getting started, generated parity table, and a 'what does not port' page"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: surfaces
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0247 (closed) shipped the getting-started guide (`website-getting-started-guide`), the landing walkthrough (`website-landing-walkthrough-from-quickstart`) and docs pages for 54 packages in `packages/website`. The README "Status and parity snapshot" is hand-maintained and stale (actiontext, trailties, tzinfo, nokogiri and msgpack were all understated on 2026-12-03). CLAUDE.md lists the PERMANENT limits: mutable Strings, runtime visibility, `fork`, pattern matching, Trilogy, importmap and propshaft.

## Acceptance criteria

- [ ] The existing getting-started guide works from the published tarballs (`launch-npm-publish-dry-run`) and is edited where it does not; `launch-fresh-machine-dry-run` times it at under five minutes.
- [ ] The parity table on the site and the README snapshot are both generated from the parity outputs; a CI check fails when the README table differs from a fresh run.
- [ ] A "what does not port" page: one plain-language paragraph per ratified PERMANENT class, linking its CLAUDE.md section.
- [ ] The package pages are checked against the publish list; a missing or extra page is fixed.
