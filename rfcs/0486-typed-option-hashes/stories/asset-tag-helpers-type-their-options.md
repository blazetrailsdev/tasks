---
title: "The asset tag helpers name their options"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: view-helpers
packages: ["actionview"]
deps: ["form-field-helpers-type-their-options"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

`imageTag`, `faviconLinkTag`, `preloadLinkTag` and `autoDiscoveryLinkTag` in `packages/actionview/lib/helpers/asset-tag-helper.ts` have five option parameters typed `Record<string, unknown>`.

From `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/asset_tag_helper.rb`:

- `image_tag`: `skip_pipeline`, `size` (`"16x10"` or a number), `srcset` as text, a hash or a list of pairs; other keys are attributes;
- `favicon_link_tag`: `skip_pipeline`; other keys are attributes;
- `preload_link_tag`: `skip_pipeline`, `type`, `as`, `crossorigin` (text or `true`), `integrity`, `fetchpriority`, `nopush`; other keys are attributes;
- `auto_discovery_link_tag`: `url_options` is text or a `url_for` hash, and `tag_options` reads `rel`, `type` and `title` and drops the rest.

`pictureTag`, `videoTag`, `audioTag`, `javascriptIncludeTag` and `stylesheetLinkTag` take their options at the end of a rest argument, so the count does not include them.

## Acceptance criteria

- The five parameters have named types. `tagOptions` is open or closed as RFC question 1 settles it.
- The five rest-argument helpers offer their option names too. TypeScript does not allow an optional element after a rest element (TS1266, ran), so each needs two overloads: sources only, and sources followed by options. If one cannot be typed without rejecting a valid call, the PR says so and leaves it.
- A new `packages/actionview/dx-tests/asset-options.test-d.ts` covers `imageTag` with a `srcset` hash, and `skipPipeline: "no"` rejected.
- No run-time change.
