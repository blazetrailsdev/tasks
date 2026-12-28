---
title: "Precompiled views read their annotation id at render, not from the build machine"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: ["trails-tsc", "actionview"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:27Z"
assignee: "precompiled-views-read-their-annotation-id-at-render"
blocked-by: null
closed-reason: null
---

## Context

A framework package's precompiled views carry the absolute path of the machine that built them. After `pnpm build`, `packages/turbo/dist/.trails/views/layouts/turbo_rails/frame.html.tse.js` contains `<!-- BEGIN /mnt/theta/trails/worktrees/<worktree>/packages/turbo/dist/app/views/layouts/turbo_rails/frame.html.tse -->`, and 52 BEGIN lines in `packages/*/dist` do the same. A published package would ship its builder's paths, and `dist/` differs between two checkouts of one commit. An app that sets `annotate_rendered_view_with_filenames` renders those paths. Found while comparing builds on trails#11411.

Rails writes `template.short_identifier` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb.rb:88-90`), which is `identifier.delete_prefix("#{Rails.root}/")` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template.rb:296-298`) and is read in the rendering process. For an engine's view Rails shows the path where the gem is installed, never where it was built.

trails bakes the id in at build time: `packages/trails-tsc/lib/plugins/tse.ts:309-310`, from the `shortIdentifier` that `build-views.ts` passes to `tseHandlerScope`. With no `Trails.root` in a package build, `packages/actionview/lib/template.ts:212-219` answers the absolute identifier. `template-short-identifier-strips-trails-root` removed the earlier build-time `path.relative`.

## Acceptance criteria

- [ ] The compiled module reads the id from the rendering process's template, as Rails does, instead of a literal written at build time.
- [ ] With annotations on, an app's view shows its root-relative path and an engine's view shows the path where it is installed.
- [ ] No file in `packages/*/dist` contains the checkout's path in a BEGIN or END comment, and a test holds it.
