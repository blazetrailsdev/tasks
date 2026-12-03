---
title: "Website: five-minute getting started, live parity table, and a 'what does not port' page"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: surfaces
packages: ["website"]
deps: [launch-rails-8-1-upgrade-landed]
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

`packages/website` (SvelteKit, RFC 0247). README "Status and parity snapshot" is hand-maintained; CLAUDE.md lists the PERMANENT limits (mutable Strings, runtime visibility, fork, pattern matching, Trilogy, importmap/propshaft).

## Acceptance criteria

- A getting-started page whose commands, from an empty directory with only Node and pnpm, end in a scaffolded app answering a request; timed under five minutes in `launch-fresh-machine-dry-run`.
- The parity table on the site and the README snapshot are both generated from the parity outputs, not copied; a CI check fails when the README table differs from a fresh run.
- A "what does not port" page: one plain-language paragraph per ratified PERMANENT class, linking the CLAUDE.md section.
- Every published package has a package page.
