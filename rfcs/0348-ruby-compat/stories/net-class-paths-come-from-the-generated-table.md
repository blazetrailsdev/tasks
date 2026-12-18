---
title: "Net::* class paths come from the generated constants table"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: tooling refactor"
---

## Context

trails#11021 made `Net::HTTPResponse#inspect` read `rbModName(this.constructor)`
(`packages/ruby-compat/lib/net/http/response.ts`; net-http
`lib/net/http/response.rb:262-264`). The response classes had no class path,
so `packages/ruby-compat/lib/net/http/responses.ts` ends with a hand-written
loop over `Object.entries(Net)` that calls `classpaths.set(klass, { path:
"Net::<id>", permanent: true })` for each `HTTPResponse` subclass.

Every other ruby-compat class path comes from
`packages/ruby-compat/lib/constants.generated.ts`, built by
`pnpm parity:class-paths` from `CORE_CLASSES` in
`scripts/api-compare/class-paths.ts`. A `CORE_CLASSES` row needs a
`vendor/ruby/<version>/` citation, and `net/http` is a default gem that is
not vendored, so the generator cannot name these classes. `Net::HTTP`,
`Net::HTTPGenericRequest` and the `Net::` error classes have no seated path
either (the errors set `prototype.name = "Net::…"` by hand).

## Acceptance criteria

- The net-http gem (or the MRI tree's `lib/net`) is a vendored source the
  class-path generator can cite, and the `Net::*` classes get their paths
  from `constants.generated.ts`.
- The loop at the end of `net/http/responses.ts` and the hand-set
  `prototype.name = "Net::…"` assignments are deleted.
- `rbModName` answers `Net::HTTP`, `Net::HTTPUnauthorized` and
  `Net::ProtocolError`, and `Net::HTTPRequestEntityTooLarge` still names
  `Net::HTTPPayloadTooLarge` (`lib/net/http/responses.rb:691`).
