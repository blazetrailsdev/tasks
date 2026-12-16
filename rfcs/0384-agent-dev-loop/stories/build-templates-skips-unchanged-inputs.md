---
title: "pnpm build skips template steps whose inputs are unchanged"
status: in-progress
updated: 2026-12-16
rfc: "0384-agent-dev-loop"
cluster: local-tool-overhead
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11509
claim: "2026-12-16T18:20:25Z"
assignee: "agent-shells-resolve-repo-tool-versions"
blocked-by: null
---

## Context

In the 250-session sample (trailmap audit `dev-tooling-time`), `pnpm build` cost 20.3h over 1,102 runs (median 54s). On an unchanged tree at `7ab5d2a92d`, `tzinfo build:data` takes 1.2s and `tsc --build` takes 1.4s, but `node scripts/build-templates.mjs` takes 13.4s (63s of CPU), because all 16 `STEPS` run every time. RFC 0380 `root-build-runs-template-steps-concurrently` (done, trails#11411) made the steps concurrent and left a cache skip open: its Definition of done allows one only "if the cache key covers every template and `USAGE` file the steps read".

## Acceptance criteria

- [ ] Each `STEPS` entry has a declared input set: the template, `USAGE` and data files its script reads, plus the script itself.
- [ ] A step is skipped when its inputs' content hash matches the one stored from its last successful run, and its outputs exist.
- [ ] `dist/` is byte-identical to a build without the skip, both from a clean tree and from one already built.
- [ ] A test shows that changing any declared input reruns that step and only that step.
- [ ] On an unchanged tree, `scripts/build-templates.mjs` takes under 2s.

## Definition of done

A cache keyed on mtimes alone does not close this story.
