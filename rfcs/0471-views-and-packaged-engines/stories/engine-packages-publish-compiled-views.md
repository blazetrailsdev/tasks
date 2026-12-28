---
title: "engine-packages-publish-compiled-views"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:26Z"
assignee: "engine-packages-publish-compiled-views"
blocked-by: null
closed-reason: null
---

## Context

An engine whose root is its package directory resolves `app/views/x.html.tse` there, and
`actionview/lib/template.ts` (`templateCompiler`) loads the compiled module from the sibling
`.trails/views/x.html.tse.js`. `Engine.findRoot` (`trailties/lib/engine.ts`) answers the package
directory, not `dist`. With no module there a production render raises
`LoadError: cannot load such file -- .../.trails/views/...`.

The chat deploy (story `chat-deploy-to-local-dokku`) hit this in actiontext: every rich-text message
failed to render. That story fixed actiontext: `build:templates` also compiles `app/views` in place
and `files` publishes `.trails`. Read from the manifests and the published 0.1.0-alpha0.14 tarballs,
not yet reproduced by a render:

- `packages/devise`: `build:templates` compiles only `dist/app/views`; `files` ships `app` and not
  `.trails`. The tarball has `app/views/devise/**.tse` and no root `.trails`.
- `packages/lexxy`: compiles both, but `files` ships `app` and not `.trails`.
- `packages/actionmailbox`: compiles only `dist/app/views`; `files` ships neither `app` nor `.trails`.
- `packages/turbo`: ships `.trails` but not `app`, so the template itself may not be found when installed.

## Acceptance criteria

- [ ] A production render of one view from each of devise, lexxy, actionmailbox and turbo works from the
      workspace and from a packed tarball
- [ ] `scripts/build-templates.mjs` declares each new output
- [ ] A test fails when a package that ships `app/views` does not build and publish the compiled modules
      its engine root resolves to
