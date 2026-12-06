---
title: "lexxy: ship packages/lexxy in its own PR from main"
status: in-progress
updated: 2026-12-06
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: ["lexxy", "actiontext"]
deps: []
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11185
claim: "2026-12-06T05:12:07Z"
assignee: "lexxy-extract-to-own-pr"
blocked-by: null
closed-reason: null
---

## Context

`packages/lexxy` (~550 lines: `lib/lexxy.ts`, `lib/lexxy/{engine,action-text-tag,attachable,form-builder,form-helper,rich-text-area-tag,version}.ts`, `lib/active-storage/blob-with-preview-url.ts`, `lib/action-text/attachables/remote-video.ts`, `test/remote-video.trails.test.ts`) ports the Ruby side of lexxy 0.9.24 (`vendor/lexxy/…`, resolved by `vendor/campfire/v1.5.13/Gemfile.lock:217`). It was written inside the Campfire mega PR trails#10888. Lexxy is 37signals' Lexical-based Action Text editor, positioned as Trix's successor; the operator chose to keep it a trails package. `vendor/sources.ts` already registers it, and ci.yml already lists `packages/lexxy` in `AR_PKGS_RE` and the AR shard steps. It reopens ActionText's `FormHelper` / `FormBuilder` through the includer write-through ratified on 2026-11-17 (CLAUDE.md, "A Ruby module is a JS object or a JS class").

## Acceptance criteria

- One PR from `main` carries `packages/lexxy`, its `vendor/sources.ts` entry and ci.yml registrations, and any actiontext change it needs, and nothing Campfire-specific.
- trails#10888 drops those files once it lands.
- The engine's tests that are portable are ported (read the gem's `test/` first); the rest are listed in the PR body.
