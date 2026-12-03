---
title: "Package readiness: a CI gate that checks every published package against the RFC § 4 checklist"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: packaging
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § 4 defines the checklist. On 2026-12-03, of the 71 packages without `"private": true`: 16 have a `README.md`, 12 a `LICENSE`, none an `AGENTS.md` or `SECURITY.md`, and there is no root `SECURITY.md`.

## Acceptance criteria

- [ ] `pnpm packages:readiness` lists every non-private package with one column per checklist item: README sections present, `LICENSE` carrying the trails notice and the upstream notice named in a table beside the script (keyed by `vendor/` source), the `package.json` `license` matching that table, `AGENTS.md`, `SECURITY.md`, and `repository` / `homepage` / `bugs` / `description`.
- [ ] It runs in CI in report mode first, and becomes blocking in the PR that turns the last row green. A new package must pass it from its first PR.
- [ ] `npm pack --dry-run` for each package confirms `README.md`, `LICENSE`, `AGENTS.md` and `SECURITY.md` are in the tarball.
