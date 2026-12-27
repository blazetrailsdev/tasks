---
rfc: "0000-a-new-app-works-as-generated"
title: "A new app works as generated"
status: draft
created: 2026-12-27
updated: 2026-12-27
owner: "@deanmarano"
packages:
  - activerecord
  - activerecord-cli
  - devise-passwordless
  - image-processing
  - mysql2
  - pg
  - scripts
  - trailties
  - vite-trails
clusters:
  - database-and-storage-config
  - generated-code-runs
  - commands-and-ci
  - generators-and-plugins
related-rfcs:
  - "0357-trailties"
  - "0061-ci-failures"
  - "0263-app-parity-for-rails-apps"
  - "0385-twitter-clone-full"
  - "0394-rails-app-migration-parity"
  - "0403-agent-dev-loop-round-2"
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number when this lands on main. -->

# RFC — A new app works as generated

## Summary

`trails new`, and the generators a new app runs next, should write code that installs, boots, type-checks and passes its own tests with no hand edits. Today some of it does not: an app made with `--database=postgresql` does not list the driver its adapter imports. This RFC takes 38 open stories about generated output and closes them against one check: generate the app, use it, and count the edits it needed.

## Motivation

Every story below was read, and every claim was compared with trails `main` at `1ed6a286ce` (2026-12-27). Three words say how far each fault was confirmed:

- **Ran:** the fault was reproduced by running that commit.
- **Read:** the code at that commit still has the shape the story describes. It was not run.
- **Reported:** only the story says so. Neither the cause nor the symptom was confirmed.

**The first command can produce an app that is missing its database driver (ran).** I generated a PostgreSQL app and a MySQL app. Their `package.json` files list npm `pg` and `mysql2`, but not `@blazetrails/pg` or `@blazetrails/mysql2`, which the adapters import. The generator is `packages/trailties/lib/generators/database.ts`, and `packages/activerecord-cli/lib/new.ts:11` has the MySQL half of the same gap.

The PostgreSQL app has a second problem. `activerecord/lib/tasks/sqlite-database-tasks.ts` imports `@blazetrails/sqlite3`, an optional peer, at the top of the file. The story reports that every `bin/trails` command then dies with an unrelated message about `activeStorage`.

**Generated files disagree with their Rails templates (ran).** The PostgreSQL app's `config/database.ts` sets `host: "localhost"` and `port: 5432` where Rails leaves both commented out, so `PGHOST` and `PGPORT` are ignored. Its `config/storage.ts` uses the relative roots `"storage"` and `"tmp/storage"`.

**Generated code needs casts (read).** Five casts remain in the generator templates: three around mailer calls in tests and previews, one in `passwords-controller.ts.tt`, and one in `authentication.ts.tt`.

**CI misses most of this (read).** `scripts/generated-app-smoke.sh` covers a lot for SQLite: it runs the model, controller, scaffold and job generators, boots in development, and boots a compiled app in production. It generates no PostgreSQL or MySQL app, does not run the authentication, mailer or system-test generators, and passes `--skip-system-test --skip-ci`, so the CI commands an app is given are never run.

The stories with an estimate add up to 1,210 LOC. 21 of the 38 have no estimate, so that total is a floor, not a forecast.

### Where the stories come from

The stories sit in these package RFCs until they are moved: 0357-trailties (33), 0296-activerecord (1), 0333-pg (1), 0364-vite-trails (1), 0412-devise-passwordless (1), 0317-image-processing (1).

## Design

### Rules for every story

- The Rails template is the target. Read the `.tt` file under `vendor/rails/v8.1.4.1/railties/lib/rails/generators/` first, and change the trails template to match it.
- Fix the framework, not the template, where the template already matches Rails and the framework cannot run it.
- Generator names, task names and directories are kebab-case. That is already ruled in the trails `CLAUDE.md` ("Casing is translated, never mirrored").

### Partly done already

These stories stay in the RFC with less work than their text suggests:

- `app-generator-hotwire-and-solid-install-tasks-unrecognized`: the turbo and stimulus packages are now listed, and the install tasks are registered. What is left is a full `trails new` run that proves it.
- `authentication-generator-templates-fail-at-runtime`: the session views and `ApplicationMailer` are fixed. The concern still indexes the session.
- `pwa-controller-serves-manifest-and-service-worker`: the controller and its test exist. A generated app has no `app/views/pwa` templates.
- `npm-edge-main-needs-published-prerelease-packages`: packages are now published from tags and release branches, so its "no publish workflow" text is out of date. `main` is still not published.

### Overlapping pairs

- `app-generator-omits-blazetrails-pg-optional-peer` and `app-generator-omits-blazetrails-mysql2-optional-peer` change the same function. Do them in one PR.
- `authentication-concern-session-bracket-access` already asks for `rootUrl()`, which is almost all of `authentication-generator-after-authentication-url-root-url`. One PR closes both.

Keep the second story of each pair in draft, so that nobody claims it alone.

### Edits to the story files

- `generated-mailer-templates-call-actions-without-a-cast`: its criteria name three templates. Add the fourth, `packages/trailties/lib/generators/test-unit/mailer/templates/functional_test.ts.tt`, which has the same cast.
- `authentication-generator-templates-fail-at-runtime`: add a criterion to remove the cast on `Current.session` in `authentication.ts.tt`. No story names it today.
- `authentication-concern-session-bracket-access`: add the `rootUrl` entry in the strict type-check test, the one part that only the other story of the pair asks for.

### Work in other RFCs

- `generated-app-installs-rc-packages-over-the-release` (RFC 0061, ready) changes the version range in `app-base.ts`, the file that the driver and `--edge` stories also change. It also looks into why install steps abort in a released app, so read its result before closing `app-generator-hotwire-and-solid-install-tasks-unrecognized`.
- `twitter-clone-boots-through-vite-plugin-trails` (RFC 0385, draft) uses the one-process server that `generated-app-smoke-boots-the-in-process-app-itself` tests.

### `database-and-storage-config` (8)

The app lists its driver, reads the usual environment variables, and writes files where Rails would.

- `app-generator-omits-blazetrails-pg-optional-peer`: a PostgreSQL app lists `@blazetrails/pg`. Ran.
- `app-generator-omits-blazetrails-mysql2-optional-peer`: a MySQL app lists `@blazetrails/mysql2`. Ran.
- `sqlite-database-tasks-import-an-optional-peer`: loading the database tasks does not need the SQLite driver. Read. Moved here from the views theme, because it stops a PostgreSQL app from starting.
- `generated-postgresql-config-hardcodes-host-and-port`: leave host and port to libpq's defaults, as Rails does. Ran.
- `pg-conndefaults-reads-libpq-environment-variables`: `conndefaults` reports `PGPORT` and its siblings. Read.
- `generated-database-config-default-timeout`: carry Rails' `timeout: 5000`. Read.
- `storage-config-roots-disk-services-at-trails-root`: root the Disk services at `Trails.root`. Ran.
- `db-system-change-shadows-a-config-database-yml`: do not leave a dead `database.yml` beside a new `database.ts`. Read.

### `generated-code-runs` (15)

What the generators write runs and type-checks as written.

- `authentication-generator-templates-fail-at-runtime`: the authentication templates run. Read; partly done.
- `authentication-concern-session-bracket-access`: use the session's `get`, `set` and `delete`. Read.
- `authentication-generator-after-authentication-url-root-url`: fall back to `rootUrl()`, not `"/"`. Read.
- `authentication-generator-configure-application-controller-uses-inject-into-class`: one `injectIntoClass` call replaces a regular expression. Read.
- `generated-mailer-templates-call-actions-without-a-cast`: call the mailer action directly. Read. Depends on `actionmailer-action-class-methods-are-typed`; see the open questions.
- `scaffold-create-with-attachment-raises-synchronous-assignment`: a scaffold with an attachment can create a record. Read.
- `generated-layout-stylesheet-link-404s`: the stylesheet the layout links to is served. Read.
- `image-tag-cannot-serve-app-assets-images`: `imageTag` of a file in `app/assets/images` gets a served URL. Reported.
- `pwa-controller-serves-manifest-and-service-worker`: generate the PWA views. Read; partly done.
- `generated-magic-link-view-fails-type-check`: the Devise magic-link view passes the type check. Read.
- `generated-app-gets-vips-backend-with-image-processing`: `image-processing` brings its vips backend. Read.
- `migration-templates-drop-kwargs-index-name-lambdas`: the migration templates read like Rails' templates. Read.
- `generated-integration-test-extends-unseated-integration-test`: the generated integration test has a class to extend. Reported.
- `controller-test-template-empty-describe-errors`: a controller test with no actions does not error. Read.
- `mountable-engine-system-test-calls-unincluded-url-helpers`: an engine's system test can call its route helpers. Read.

### `commands-and-ci` (8)

The commands an app is given do what they say, and CI runs them.

- `app-generator-hotwire-and-solid-install-tasks-unrecognized`: the install tasks that `trails new` calls are recognized. Read; partly done.
- `app-generator-dev-link-overrides-leave-imports-unresolved`: `--dev` resolves every package its templates import. Read.
- `npm-edge-main-needs-published-prerelease-packages`: `--edge` and `--main` have packages to install. Read; partly done.
- `generated-bin-dev-stops-its-commands-not-only-their-shells`: stopping `bin/dev` stops the server and Vite. Read.
- `generated-bins-import-config-by-a-relative-specifier`: `bin/trails` and `bin/ci` start on Windows. Read.
- `ci-template-installs-the-ci-packages`: the CI workflow installs the system packages the app needs. Ran.
- `generated-app-smoke-boots-the-in-process-app-itself`: smoke-test the one-process app itself. Read.
- `generated-app-smoke-runs-the-generated-ci-commands`: smoke-test the commands in the generated CI workflow. Read.

### `generators-and-plugins` (7)

Generator names, errors and plugin output.

- `generator-hook-errors-swallowed-by-invoke`: an error in a hook generator reaches the caller. Reported.
- `generators-write-namespace-directories-in-kebab-case`: namespace directories are kebab-case. Read.
- `generator-invoke-status-names-are-kebab-case`: `invoke` status lines are kebab-case. Read.
- `cli-task-names-are-snake-case`: task names are kebab-case. Read.
- `plugin-skip-gemspec-package-entries-land-nowhere`: a plugin made with `--skip-gemspec` keeps its dependencies. Read.
- `generated-plugin-lints-unawaited-promises`: plugins get the app's promise lint rules. Read.
- `plugin-devcontainer-templates-read-node-version`: no pinned Node version in the plugin and devcontainer templates. Read.

## Non-goals

- **Migrating an existing Rails app:** RFC 0263 and RFC 0394 own that.
- **The cost of trails' own test runs and CI:** RFC 0403. This RFC changes the generated-app smoke test only to cover more of the app.
- **Generated views that other packages own:** Devise's views in twitter-clone are RFC 0385. The one exception here is the magic-link view.
- **Red CI jobs:** a failing run is a story in RFC 0061, even when a generated app causes it.

## Alternatives considered

- **Leave the stories in the package RFCs:** they never reach the ready queue there, and one symptom ("a new PostgreSQL app does not start") is split over three packages.
- **Fix only the PostgreSQL path:** smaller, but the authentication, mailer and scaffold generators fail for SQLite users too.
- **Put the smoke-test stories last:** rejected. Without the wider smoke test nothing keeps the other fixes in place.

## Rollout

1. **Merge.** The finalizer assigns this RFC its number.
2. **Ingest.** `tasks ingest` publishes the RFC to the shared database.
3. **Move the stories**, one command per cluster. `<rfc>` is the numbered directory name. `tasks rehome` does not set a story's `cluster:`, so step 5 sets it to the cluster named here.

   ```bash
   # database-and-storage-config
   tasks rehome \
     app-generator-omits-blazetrails-pg-optional-peer \
     app-generator-omits-blazetrails-mysql2-optional-peer \
     sqlite-database-tasks-import-an-optional-peer \
     generated-postgresql-config-hardcodes-host-and-port \
     pg-conndefaults-reads-libpq-environment-variables \
     generated-database-config-default-timeout \
     storage-config-roots-disk-services-at-trails-root \
     db-system-change-shadows-a-config-database-yml \
     --to <rfc>
   ```

   ```bash
   # generated-code-runs
   tasks rehome \
     authentication-generator-templates-fail-at-runtime \
     authentication-concern-session-bracket-access \
     authentication-generator-after-authentication-url-root-url \
     authentication-generator-configure-application-controller-uses-inject-into-class \
     generated-mailer-templates-call-actions-without-a-cast \
     scaffold-create-with-attachment-raises-synchronous-assignment \
     generated-layout-stylesheet-link-404s \
     image-tag-cannot-serve-app-assets-images \
     pwa-controller-serves-manifest-and-service-worker \
     generated-magic-link-view-fails-type-check \
     generated-app-gets-vips-backend-with-image-processing \
     migration-templates-drop-kwargs-index-name-lambdas \
     generated-integration-test-extends-unseated-integration-test \
     controller-test-template-empty-describe-errors \
     mountable-engine-system-test-calls-unincluded-url-helpers \
     --to <rfc>
   ```

   ```bash
   # commands-and-ci
   tasks rehome \
     app-generator-hotwire-and-solid-install-tasks-unrecognized \
     app-generator-dev-link-overrides-leave-imports-unresolved \
     npm-edge-main-needs-published-prerelease-packages \
     generated-bin-dev-stops-its-commands-not-only-their-shells \
     generated-bins-import-config-by-a-relative-specifier \
     ci-template-installs-the-ci-packages \
     generated-app-smoke-boots-the-in-process-app-itself \
     generated-app-smoke-runs-the-generated-ci-commands \
     --to <rfc>
   ```

   ```bash
   # generators-and-plugins
   tasks rehome \
     generator-hook-errors-swallowed-by-invoke \
     generators-write-namespace-directories-in-kebab-case \
     generator-invoke-status-names-are-kebab-case \
     cli-task-names-are-snake-case \
     plugin-skip-gemspec-package-entries-land-nowhere \
     generated-plugin-lints-unawaited-promises \
     plugin-devcontainer-templates-read-node-version \
     --to <rfc>
   ```

4. **Settle the open questions.** The operator answers each one, or defers it to the story it blocks. That story then stays in draft and carries the question.
5. **Edit the story files**, in the same PR that sets `cluster:`. Workers read the story, not this README. Make every change under "Edits to the story files", and cut the finished work listed under "Partly done already" from those stories.
6. **Set the dependencies.** None to add: `generated-mailer-templates-call-actions-without-a-cast` already depends on `actionmailer-action-class-methods-are-typed`, and no other story here has to wait.
7. **Activate**: `tasks rfc-status <rfc> active`.
8. **Check each story, then mark it ready** with `tasks status-set <id> ready`, one cluster at a time:
   - Reproduce a **Reported** fault first. If it is gone, close the story as `FALSIFIED:` with the evidence. In the sweep behind this RFC, 13 of 171 stories were already fixed.
   - Give a story with no estimate an `est-loc`, and split it if it is over the 700 LOC limit.
9. **Order of work.** Past the dependencies above, this is a preference. Start with `database-and-storage-config`, then the two smoke-test stories in `commands-and-ci`, so later fixes are held by CI. The other clusters can run in parallel.

This is the first of the five RFCs to activate. The other four are "Active Record: silent wrong answers and second databases", "Testing an app", "Views and packaged engines" and "Type-checking an app needs no casts".

## Verification

| Measure                                                                                                                | Now                                   | Target         |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------- | -------------- |
| Databases the generated-app smoke test covers (SQLite, PostgreSQL, MySQL)                                              | 1 of 3                                | 3 of 3         |
| Hand edits needed before a new app on each database installs, migrates, type-checks and passes its tests               | at least 1 on PostgreSQL and on MySQL | 0 on all three |
| Casts in generator templates (`git grep -E "as (any\|never\|unknown as)" -- 'packages/trailties/lib/generators/*.tt'`) | 5                                     | 0              |
| Commands in the generated CI workflow that the smoke test runs                                                         | 0                                     | all            |
| Stories open                                                                                                           | 38                                    | 0              |

The smoke test also runs the authentication, mailer and system-test generators, and fails on a 404 or an `Unrecognized command`.

## Open questions

1. **How should the mailer story get its dependency?** `generated-mailer-templates-call-actions-without-a-cast` waits for `actionmailer-action-class-methods-are-typed`, which is listed in "Type-checking an app needs no casts", the last RFC to activate. Recommendation: move that one story into this RFC when the stories are moved. Otherwise the mailer story waits for the last RFC, and the four mailer casts stay in the templates until then.
   Blocks: `generated-mailer-templates-call-actions-without-a-cast`.
2. **Are `--edge` and `--main` worth publishing for?** They need prereleases published from `main`. Recommendation: defer the story until the operator decides how often to publish.
   Blocks: `npm-edge-main-needs-published-prerelease-packages`.

## Changelog

- 2026-12-27: initial RFC
