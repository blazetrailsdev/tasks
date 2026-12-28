---
title: "storage-config-roots-disk-services-at-trails-root"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:18:27Z"
assignee: "storage-config-roots-disk-services-at-trails-root"
blocked-by: null
closed-reason: null
---

## Context

Rails' generated storage config roots the Disk services at the application
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/config/storage.yml.tt:3,7`):

    root: <%%= Rails.root.join("tmp/storage") %>
    root: <%%= Rails.root.join("storage") %>

trails writes relative paths
(`packages/trailties/lib/generators/trails/app/templates/config/storage.ts.tt`, `root: "tmp/storage"` and
`root: "storage"`), so uploads land in the process's working directory, not the application's root.
The test isolation app copies this (`packages/trailties/test/support/isolation/global-setup.ts:37`), as do
`packages/trailties/test/fixtures/boot-app/config/storage.ts` and `boot-app-multi-db/config/storage.ts`.
Running `packages/trailties/test/application/active-storage/uploads-integration.test.ts` from the repo root
leaves the uploaded blob in an untracked `storage/` directory there.

## Acceptance criteria

- The generated `config/storage.ts` roots `test` and `local` at `Trails.root` joined with `tmp/storage` and
  `storage`, and the isolation app and boot-app fixtures match.
- `uploads-integration.test.ts` run from the repo root leaves no `storage/` directory there.
