---
title: "trailmap: generated OpenAPI is checked in CI and drift-checked in dev and test"
status: in-progress
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: [actionpack, trails-tsc]
deps: [openapi-request-bodies-from-permit, dev-mode-json-drift-check, openapi-check-mode]
deps-rfc: []
est-loc: 400
priority: null
pr: trailmap#228
claim: "2026-12-01T14:56:39Z"
assignee: "trailmap-frontend-typed-client"
blocked-by: null
---

**Lands in:** trailmap.

## Context

RFC 0136 makes trailmap the proving ground. Generate trailmap's
`openapi.json` in its build, run `openapi-typescript` for the Vite frontend,
and replace its hand-written response types with an `openapi-fetch` client.

## Acceptance criteria

- Moved to `trailmap-frontend-uses-generated-client`: the frontend is plain JS with no hand-written API types, and it uses trails-tsc's `--client` output, which replaces `openapi-fetch`.
- [ ] The drift check is enabled in trailmap's test and dev runs, with zero mismatches.
- [ ] CI runs `trails-tsc-views openapi --check`.
- [ ] Every gap found is filed as a trails story against this RFC.
