---
title: "Website: accuracy pass over every guide, the docs home page and the package pages"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: surfaces
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The docs site (`packages/website/docs/`, VitePress) was written from scratch between 2026-11-19 and 2026-11-22 (RFC 0247), and trails has shipped a lot since. A scan of main on 2026-12-04 found guides stating as fact things that are no longer true:

- `guides/action-view-overview.md:72`: "Jbuilder is not ported". `packages/jbuilder` exists.
- `guides/active-storage-overview.md:79`: "The S3, Azure and Google Cloud Storage services are not ported yet". `packages/activestorage/lib/service/{s3,azure-storage,gcs}-service.ts` exist, with tests.
- `guides/action-view-helpers.md:347`: "`atomFeed` is not ported yet". `packages/actionview/lib/helpers/atom-feed-helper.ts` exists.
- `docs/index.md` (the docs home page) was last changed 2026-04-14. It lists six packages (there are 70+), and its "Rails Deviations" card links to `/guides/`.
- `guides/getting-started.md` is 79 lines and predates the Campfire and Writebook examples.

Every guide's claims of the form "not ported", "not supported" or "trails ships X and Y" are point-in-time facts with nothing to check them, so they go stale silently.

## Acceptance criteria

- [ ] Every "not ported / not yet / not supported" claim in `docs/guides/*.md` is checked against main and fixed or removed. The three above are fixed.
- [ ] Every guide's code samples are re-checked against the current API (imports, `await`, option names), and each guide links its package page.
- [ ] `docs/index.md` is rewritten: it describes trails as it is at launch, links getting started, the playground and the package index, and drops the six-package card list.
- [ ] Package pages (`docs/packages/`) show each package's current parity row from the parity outputs, not prose.
- [ ] A check runs in CI and fails when a guide says a package or file is "not ported" while that package or file exists. It can be a list of claim-to-path pairs kept beside the guides.
- [ ] The Rails version the guides cite (`v8.0.5.2`) moves with `launch-rails-8-1-upgrade-landed`.
