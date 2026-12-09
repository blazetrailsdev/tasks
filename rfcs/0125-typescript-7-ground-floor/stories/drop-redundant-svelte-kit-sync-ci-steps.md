---
title: "Drop CI svelte-kit sync steps made redundant by the website prepare script"
status: done
updated: 2026-12-09
rfc: "0125-typescript-7-ground-floor"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11309
claim: "2026-12-09T21:20:45Z"
assignee: "drop-redundant-svelte-kit-sync-ci-steps"
blocked-by: null
closed-reason: null
---

## Context

trails#11299 added `"prepare": "svelte-kit sync"` to `packages/website/package.json`, so every `pnpm install` generates `packages/website/.svelte-kit/`. The explicit `svelte-kit sync` steps that follow an install are now redundant: `.github/workflows/ci.yml:1118`, `ci.yml:2579`, `.github/workflows/pages.yml:59`, `.github/workflows/website-preview.yml:69` (line numbers as of the trails#11299 review). The website's `pretest: svelte-kit sync` is likewise redundant after install.

## Acceptance criteria

- The four workflow steps are removed, and the jobs still pass (website test, pages build, preview build).
- Decide whether `pretest` stays (it covers a run after a manual `rm -rf .svelte-kit`); keep it if so.
