---
title: "Browser runtime implements registerGenerationalLoader so Zeitwerk reload works"
status: in-progress
updated: 2026-12-03
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11062
claim: "2026-12-03T18:41:40Z"
assignee: "app-image-export-cli-check-and-rename-meta"
blocked-by: null
closed-reason: null
---

## Context

In the browser runtime, any change to a watched file between boot and a request makes `FileUpdateChecker` (`packages/trailties/lib/application/finisher.ts:173`, Rails `railties/lib/rails/application/finisher.rb` `set_clear_dependencies_hook`) call `Dependencies.clear` → `Zeitwerk::Loader#reload` → `unload` → `_installResolveHook` (`packages/zeitwerk/lib/core-ext/kernel.ts:23-34`). That throws `NotImplementedError: registerGenerationalLoader() function is unimplemented on this machine`, because the browser process adapter does not implement it.

Found on trails#11053. A committed `db/schema.ts` that prettier had reflowed differed from the runtime's post-migrate dump (`packages/browser-runtime/lib/main.ts:429-435` writes it back). The rewrite tripped the checker mid-seed and the boot failed. The PR worked around it by making the template schema byte-exact and adding it to `.prettierignore`. The underlying crash remains: any in-session write to a watched file (a schema dump after a user's migration, or a generator writing into `app/`) can take the app down instead of reloading it.

## Acceptance criteria

- The browser process adapter implements `registerGenerationalLoader`, so `Loader#reload` works in the playground as it does under Node: a changed watched file reloads constants on the next request.
- A regression test (browser-runtime, or a playground smoke step) edits a watched file in a running app, issues a request, and gets a 200 rather than the NotImplementedError.
