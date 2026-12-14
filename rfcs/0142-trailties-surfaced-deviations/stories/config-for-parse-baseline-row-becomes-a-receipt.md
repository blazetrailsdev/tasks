---
title: "Application#config_for: replace the stale parse baseline row with its ruled receipt"
status: draft
updated: 2026-12-14
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Application#configFor` (`packages/trailties/lib/application.ts:514`) omits Rails'
`ActiveSupport::ConfigurationFile.parse(yaml)`
(`vendor/rails/v8.1.4.1/railties/lib/rails/application.rb:286-310`). The omission is
held by a generic RFC 0047 seed row in
`packages/trailties/parity/call-mismatches-exclude/trailties/application.json`
(`config_for` / `parse`), whose reason still says "pending per-cluster burndown review".

It is no longer pending. `packages/trailties/CLAUDE.md` § "Config files are TypeScript
modules" (operator ruling 2026-11-25, reaffirmed 2026-12-14 when
`config-for-reads-yml-through-configuration-file` closed PERMANENT) rules that
`configFor` loads `config/<name>.ts` / `.js` and never reads YAML, so it never calls
`ConfigurationFile.parse`.

The rest of the body still has to match Rails: the `shared` merge arms, the
`OrderedOptions` wrap and the raise.

## Acceptance criteria

- [ ] `configFor` carries `@missingRailsCall parse — PERMANENT` in its JSDoc, with no prose.
- [ ] The `config_for` / `parse` row is deleted by hand and the gate's mark narrowed with
      its `:tighten` command; no reseed.
- [ ] The body is re-read against `application.rb:286-310`, and any other divergence in the
      `shared` merge or `OrderedOptions` arms is converged.
- [ ] `pnpm parity:api:calls` and `pnpm parity:api:calls:args` stay green.
