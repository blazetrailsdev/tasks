---
title: "Pages build fails when the site exceeds a size budget, before the deploy times out"
status: done
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11355
claim: "2026-12-11T15:58:01Z"
assignee: "ar-shard2-oom-reconnect-recursion-burst"
blocked-by: null
closed-reason: null
---

## Context

`Deploy to GitHub Pages` timed out on `main` @ c6b0a9e2 (run 48170839960, story `red-c6b0a9e2`, fixed by trails#11280). The published site had grown to 2.2 GB uncompressed, 15,724 files, against GitHub Pages' 1 GB site limit, and nothing in the workflow noticed: `actions/upload-pages-artifact` uploaded the 412 MB compressed artifact, and `actions/deploy-pages` sat in `syncing_files` until its 10-minute timeout. For hours before that, deploys of the same artifact ranged from 50 s to 7 min and passed.

trails#11280 removed the cause (`metaChunk: true` in `packages/website/docs/.vitepress/config.ts`; VitePress was inlining a 381 KB page-hash map into each of ~5,300 pages) and brought `build/docs` to 329 MB, the whole site to about 355 MB. The site still grows with every ported package (typedoc emits one page per class, function and interface under `docs/api/@blazetrails/<pkg>/`), and the only signal of a second overrun is again a deploy timeout on `main`, which pauses the spawn loop.

The build job is `build` in `.github/workflows/pages.yml`; the site is assembled in `packages/website/build` and handed to `actions/upload-pages-artifact@v5`. `website-preview.yml` runs the same `docs:build` on PRs.

## Acceptance criteria

- The `Build site` job in `.github/workflows/pages.yml` measures the uncompressed size of `packages/website/build` before `upload-pages-artifact` and fails with a message naming the size, the budget, and the largest top-level directories when it exceeds a budget set well under 1 GB (e.g. 700 MB).
- The same check runs in `website-preview.yml`, so a PR that pushes the site over the budget reds on the PR and not on `main`.
- The step prints the measured size on every run, so growth is visible in the log.
