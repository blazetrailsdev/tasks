---
title: "prepare-callbacks-run-before-app-files-load"
status: blocked
updated: 2026-12-31
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator decision: may config.toPrepare blocks run before the app's files load? Under the forced eager load (RFC 0286) a block that reads an app constant synchronously would then raise NameError, so AC1 and AC2 cannot both hold for such blocks. Options: (a) run the blocks first, as Rails does, and have blocks await the load (rbAutoloadLoad / eagerLoadDir); (b) keep the current order. Corrected 2026-12-30 at trails b5e8d831a2: the chat and electron-writebook initializers and configuration.test.ts do not read an autoloaded constant synchronously (they use ES imports or set a flag). What does rely on loaded app files: the toPrepare blocks in actiontext/lib/engine.ts (scans Base.descendants) and trailties/lib/trailties/active-record.ts (warms the pools that exist by then), plus any app block that looks a constant up. Not trialled."
closed-reason: null
---

## Context

Boot loads an app's files before the `to_prepare` blocks run, so a class that an app file extends has not been patched yet.

- trails: `setup_main_autoloader` ends with an awaited `eagerLoad` (`packages/trailties/lib/application/finisher.ts:127`). `run_prepare_callbacks` runs later (`finisher.ts:165`).
- Rails: `setup_main_autoloader` ends at `autoloader.setup` and loads nothing. `run_prepare_callbacks` comes before `eager_load!`, "so it happens in exactly the same point regardless of config.eager_load" (`vendor/rails/v8.1.4.1/railties/lib/rails/application/finisher.rb:46`, `:72-81`).

`packages/trailties/CLAUDE.md` § "The application loader is Zeitwerk" keeps the forced eager load, by an operator ruling (RFC 0286). It does not cover this ordering.

Found in trails#11937. devise-security adds `checkCaptcha` and `checkSecurityQuestion` to `Devise::UnlocksController` in a `toPrepare` block (`packages/devise-security/lib/trails.ts`). In `examples/devise-gallery`, `Users::UnlocksController` extends that controller, and `this.skipBeforeAction(":checkCaptcha", ":checkSecurityQuestion")` in it stops the boot:

    ArgumentError: Before process_action callback :checkCaptcha has not been defined

`raise: false` would not help: the callbacks are added to the parent afterwards, and reach the subclass. So the controller overrides both methods with empty ones (`examples/devise-gallery/app/controllers/users/unlocks-controller.ts`).

## Acceptance criteria

- [ ] With `config.eagerLoad` true and false, a `toPrepare` block that adds a callback to an engine's class runs before an app class extending it is loaded, at boot and after a reload. A test covers it.
- [ ] A `toPrepare` block that reads an app constant awaits its load. Constants that earlier initializers read are still loaded by then.
- [ ] `Users::UnlocksController` in `examples/devise-gallery` uses `skipBeforeAction` in place of its two empty methods, and its JSDoc and the README's sentence on them are updated.
- [x] The operator has ruled on the order (below).

## Ruling (operator, 2027-01-01)

`toPrepare` blocks run before the app's files load, as in Rails. A block that looks up an app constant awaits the load itself (`rbAutoloadLoad` or `eagerLoadDir`). The forced eager load (RFC 0286) stays; only the order changes.

Two framework blocks rely on loaded app files and have to change with it: the one in `packages/actiontext/lib/engine.ts`, which scans `Base.descendants`, and the one in `packages/trailties/lib/trailties/active-record.ts`, which warms the connection pools. This order has not been tried yet. If one of them cannot work, stop and report it. Record the rule in `packages/trailties/CLAUDE.md`.
