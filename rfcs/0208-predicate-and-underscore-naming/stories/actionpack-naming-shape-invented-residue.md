---
title: "actionpack-naming-shape-invented-residue"
status: in-progress
updated: 2026-11-30
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10926
claim: "2026-11-30T00:15:32Z"
assignee: "actionpack-naming-shape-invented-residue"
blocked-by: null
closed-reason: null
---

## Context

Residue after the ivar-mirror autofix (`rails-private-jsdoc-autofixes-public-ivar-mirrors`): `pnpm parity:api:naming-shape --list actionpack` on 2026-11-29 reports ivarPublic 0 and the rows below (invented / jsProtocol). actionpack is already in the gate's `ENROLLED`, so these can only shrink. Paths are relative to each package key's src dir.

```text
  http/request.ts:863 call → jsProtocol, http/request.rb:84
  journey/gtg/transition-table.ts:36 toJSON → jsProtocol, no Rails counterpart
  journey/route.ts:50 call → jsProtocol, journey/route.rb:33
  routing/polymorphic-routes.ts:34 _routes → invented, no Rails counterpart
  system-test-case.ts:50 _context → invented, no Rails counterpart
  system-test-case.ts:51 _page → invented, no Rails counterpart
  system-testing/test-helpers/screenshot-helper.ts:23 _page → invented, no Rails counterpart
  system-testing/test-helpers/setup-and-teardown.ts:5 _context → invented, no Rails counterpart
  base.ts:380 _viewPaths → invented, no Rails counterpart
  base.ts:398 _writeLayoutMethod → invented, no Rails counterpart
  base.ts:401 _layout → invented, no Rails counterpart
  base.ts:402 _layoutConditions → invented, no Rails counterpart
  base.ts:405 _routes → invented, no Rails counterpart
  base.ts:423 _helpers → invented, no Rails counterpart
  base.ts:424 _helpers → invented, no Rails counterpart
  base.ts:425 _helperMethods → invented, no Rails counterpart
  base.ts:429 _helpersForModification → invented, no Rails counterpart
  base.ts:578 _parameterEncodings → invented, no Rails counterpart
  metal.ts:127 _request → invented, metal.rb:164
  metal.ts:128 _response → invented, metal.rb:170
  metal.ts:129 _params → invented, metal.rb:219
  metal/etag-with-template-digest.ts:17 _prefixes → invented, no Rails counterpart
  metal/implicit-render.ts:21 _prefixes → invented, no Rails counterpart
  metal/parameter-encoding.ts:10 _parameterEncodings → invented, no Rails counterpart
  metal/renderers.ts:40 _processOptions → invented, no Rails counterpart
  metal/request-forgery-protection.ts:397 _markedForSameOriginVerification → invented, metal/request_forgery_protection.rb:445
  metal/strong-parameters.ts:183 toJSON → jsProtocol, no Rails counterpart
  renderer.ts:16 _routes → invented, no Rails counterpart
  base.ts:62 _actionName → invented, base.rb:44
  index.ts:95 _normalizeArgs → invented, no Rails counterpart
  index.ts:108 _normalizeOptions → invented, no Rails counterpart
  index.ts:112 _processOptions → invented, no Rails counterpart
  index.ts:186 _helpersForModification → invented, no Rails counterpart
  trailties/routes-helpers.ts:29 _routes → invented, no Rails counterpart
```

## Acceptance criteria

- [ ] Each row is renamed to its Rails name, made TS-private, or receipted with `@noRailsEquivalent` (js-protocol rows: `PERMANENT` citing CLAUDE.md § "A \`?\` or \`\_\` in a name", rule 5).
- [ ] `--list actionpack` debt dimensions reach 0.
