---
title: "Port writebook's eight remaining view templates"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11934
claim: "2026-12-27T12:18:45Z"
assignee: "app-migration-tests-level-rspec"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:app writebook --missing` at trails#11882 (b7e9f52377) reports the views level at 96/104. The eight missing templates are in no story. Sources are under `vendor/writebook/v1.2.9/`, the port is `examples/electron-writebook/`.

- **Upload response.** `app/controllers/action_text/markdown/uploads_controller.rb:7-15` ends `create` with `render :create, status: :created, formats: :json`, which renders `app/views/action_text/markdown/uploads/create.json.jbuilder:1-4` (`message`, `fileName`, `mimetype`, `fileUrl`). The port's `app/controllers/action-text/markdown/uploads-controller.ts` (`create`) builds that object inline with `render({ json: ... })` and has no template.
- **PWA.** `config/routes.rb:77-78` maps `service-worker` and `manifest` to `rails/pwa`, which renders `app/views/pwa/service-worker.js` and `app/views/pwa/manifest.json.erb`; `app/views/layouts/application.html.erb:23` links `/manifest.json`. The port has none of the routes, templates or link. trails already ports the controller: `packages/trailties/lib/pwa-controller.ts`.
- **Mailer.** `app/mailers/application_mailer.rb:1-4` sets `layout "mailer"`, with `app/views/layouts/mailer.html.erb` and `mailer.text.erb`. The port has no `app/mailers`.
- **Access partials.** `app/views/books/accesses/_editor.html.erb`, `_none.html.erb` and `_reader.html.erb`. Upstream has no caller for them (only `books/accesses/access` is rendered), so port them as they stand and add no caller.

Not part of this story: `InlineScriptHashes#script_hashes` (`app/controllers/concerns/inline_script_hashes.rb:32`) hashes the importmap's inline scripts, and importmap-rails is out of scope (`docs/porting/out-of-scope.md`).

## Acceptance criteria

- `UploadsController#create` renders a jbuilder `create` template with `status: ":created"` and `formats`, as Rails does, and the response body is unchanged.
- The `service-worker` and `manifest` routes are drawn at Rails' position with Rails' names, both templates are ported, the layout links `/manifest.json`, and requests to both routes return the rendered templates.
- `ApplicationMailer` and both mailer layouts are ported.
- The three access partials are ported.
- `pnpm parity:app writebook --level views` reports 104/104, with nothing excluded.
