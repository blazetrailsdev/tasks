---
rfc: "0000-views-and-packaged-engines"
title: "Views and packaged engines"
status: draft
created: 2026-12-27
updated: 2026-12-27
owner: "@deanmarano"
packages:
  - actionmailbox
  - actionpack
  - actiontext
  - actionview
  - activerecord
  - activestorage
  - activesupport
  - devise
  - geared-pagination
  - jbuilder
  - lexxy
  - rack-attack
  - ruby-compat
  - scripts
  - trails-tsc
  - trailties
  - tse-compiler
  - turbo
  - vite-assets
  - vite-trails
clusters:
  - templates
  - helpers-and-urls
  - rebuilds-and-overlapping-renders
  - packages-ship-and-load
  - boot
related-rfcs:
  - "0357-trailties"
  - "0293-actionview"
  - "0359-tse-compiler"
  - "0213-zeitwerk-build-time-autoloader"
  - "0281-view-component-gem-port"
  - "0375-request-path-tail-latency-and-gc-promotion"
  - "0385-twitter-clone-full"
  - "0403-agent-dev-loop-round-2"
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number when this lands on main. -->

# RFC — Views and packaged engines

## Summary

Two things should hold for every page an app renders. A `.tse` template should behave like the ERB template it was ported from, and a view that ships inside a package should render after `pnpm install`, not only in the trails checkout. This RFC takes 35 open stories where one of the two fails.

## Motivation

Every story below was read, and every claim was compared with trails `main` at `1ed6a286ce` (2026-12-27). Three words say how far each fault was confirmed:

- **Ran:** the fault was reproduced by running that commit.
- **Read:** the code at that commit still has the shape the story describes. It was not run.
- **Reported:** only the story says so. Neither the cause nor the symptom was confirmed.

**A template can render its content out of order (ran).** `<% times(2, (i) => { %><li><%= i %></li><% }) %>END` renders `<li><li>0</li>1</li>END`. Rails renders `<li>0</li><li>1</li>END`. The compiler makes the block async, and a synchronous helper does not wait for it.

**Packages do not all ship the views they need (read).** A compiled view is looked up in `.trails/views` beside the engine's `app/views`. The devise and actiontext packages list that directory in `files`. The lexxy and actionmailbox packages do not, and turbo lists it without `app`.

**Compiled views contain the build machine's paths (ran).** After `pnpm build`, 47 lines in `packages/*/dist/.trails` contain an absolute `BEGIN /…` path from the machine that built them.

**Packages do not load the way a gem does (read).** Importing `@blazetrails/turbo` does not load its engine. Rack-attack and jbuilder do not load their railtie. Engines pass `import.meta.dirname` by hand, in 20 places, and it is undefined in a browser bundle.

The stories with an estimate add up to 1,640 LOC. 16 of the 35 have no estimate, so that total is a floor, not a forecast.

### Where the stories come from

The stories sit in these package RFCs until they are moved: 0293-actionview (10), 0357-trailties (7), 0359-tse-compiler (5), 0291-actionpack (3), 0356-trails-tsc (2), 0298-activestorage (2), 0292-actiontext (1), 0360-turbo (1), 0336-rack-attack (1), 0348-ruby-compat (1), 0363-vite-assets (1), 0364-vite-trails (1).

## Design

### Rules for every story

- A template story starts from the ERB behavior, checked by running Ruby, and ends with a test that compares rendered output, not compiled source.
- A packaging story is proved from a packed tarball in a generated app. The checkout always has the source files, so a test there cannot fail.
- Names an app writes (elements, data keys, directories) follow the camelCase and kebab-case rules in the trails `CLAUDE.md`.

### Partly done already

- `engine-packages-publish-compiled-views`: done for devise and actiontext in their manifests. Lexxy, actionmailbox, turbo and the test that guards the rule are left.
- `tse-compiler-marks-template-blocks`: the compiler now marks blocks (trails#11140). Left: delete the `block` helper in `examples/electron-writebook/app/helpers/application-helper.ts` that worked around it.
- `activestorage-boot-loads-only-configured-services`: Azure is gone, so boot loads four services, not five. It still loads all of them.

### Order inside this RFC

`precompiled-views-read-their-annotation-id-at-render` and `engine-packages-publish-compiled-views` change what a package ships. The annotation goes first, so the published files are right the first time. `engine-views-resolve-source-not-dist` asks for one mapping from an engine's root to its compiled views, so that mapping is settled before more directories are published. The tarball test is part of `engine-packages-publish-compiled-views`, so it comes after both.

### Edits to the story files

- `tse-views-cannot-reference-app-constants`: its criterion asks for "an imported constant". If the operator chooses the autoloader (question 2), change that to a constant that the app autoloads.
- `tag-builder-multi-word-element-casing`, `template-date-is-ruby-date-not-js-date`, `tse-views-reach-core-ext-predicates` and `prepare-callbacks-run-before-app-files-load`: record the operator's answers.

### Work in other RFCs

- RFC 0403 (active) works on `scripts/build-templates.mjs`, which `concurrent-template-builds-delete-each-others-output` changes. If that RFC fixes the shared build directory first, close the story here.
- `twitter-clone-boots-through-vite-plugin-trails` (RFC 0385, draft) meets both Vite stories in `boot`, since it adds `@blazetrails/vite-trails` to an app that has no `config/vite.json`.
- `view-component-build-views-sidecars` (RFC 0281, postponed) changes `packages/trails-tsc/lib/build-views.ts` too. It is not waiting for this RFC.

### `templates` (9)

A `.tse` template compiles and reads names as ERB does.

- `tse-sync-block-helper-renders-in-order`: a synchronous helper's block renders in order. Ran.
- `tse-await-multi-statement-tags`: every helper call in a `<% %>` tag is awaited. Reported.
- `tse-compiler-marks-template-blocks`: delete the workaround the compiler fix made unnecessary. Read; partly done.
- `tse-compiler-errors-carry-source-position`: compiler errors name the line. Read.
- `syntax-error-in-template-answers-empty-500`: a syntax error shows the error page, not an empty 500. Reported.
- `tse-views-cannot-reference-app-constants`: a view can name an app constant. Reported.
- `tse-views-reach-core-ext-predicates`: a view can call `isPresent` and its siblings. Read.
- `template-date-is-ruby-date-not-js-date`: decide what `Date` means in a template. Read; needs a decision.
- `rendering-helper-render-block-move-across`: `render` takes a block after its options. Read.

### `helpers-and-urls` (7)

View helpers, URLs and error pages answer as Rails does.

- `label-and-placeholder-fallbacks-humanize-camelcase-names`: `fullName` becomes "Full name". Read.
- `tag-builder-multi-word-element-casing`: multi-word element names follow the casing rule. Read; needs a decision.
- `layouts-generated-methods-leak-into-action-methods`: generated layout methods are not actions. Read.
- `representation-url-loses-variation-key-under-path-params`: an image variant's URL works on a slugged route. Reported.
- `direct-route-blocks-read-async-associations`: a `direct` route can read an association. Read.
- `rescue-templates-print-ruby-class-path`: error pages print the Ruby class path. Read.
- `lazy-url-helpers-trap-through-an-including-module`: route helpers load lazily through an including module. Read.

### `rebuilds-and-overlapping-renders` (4)

A view stays correct while files change or two renders overlap.

- `view-stays-stale-when-a-request-lands-before-its-rebuild`: an edited view is shown after its rebuild. Reported.
- `overlapping-renders-of-one-view-restore-its-state-out-of-order`: two renders on one view keep their own state. Read.
- `tse-tracker-static-dependency-keeps-a-snake-case-directory`: cache dependencies find kebab-case directories. Read.
- `concurrent-template-builds-delete-each-others-output`: two template builds do not delete each other's files. Read.

### `packages-ship-and-load` (9)

A package's views, models and migrations work after an install.

- `engine-packages-publish-compiled-views`: every engine publishes its compiled views. Read; partly done.
- `engine-views-resolve-source-not-dist`: an engine's view path and its compiled views agree. Reported.
- `precompiled-views-read-their-annotation-id-at-render`: no build-machine paths in packages. Ran.
- `install-migrations-copies-ts-source-not-dist`: an install task copies the TypeScript migration. Read.
- `rich-text-model-not-seated-when-actiontext-loads`: `ActionText.RichText` exists once Action Text loads. Read.
- `turbo-package-entry-requires-engine`: importing turbo loads its engine. Read.
- `gem-main-file-requires-its-railtie-when-rails-is-defined`: rack-attack, jbuilder and geared-pagination load their railtie. Read.
- `bundler-require-loads-development-and-test-groups`: development and test packages load in their environments. Read.
- `engine-called-from-undefined-without-import-meta-dirname`: an engine finds its root in a bundle. Read.

### `boot` (6)

Starting an app runs the same steps as Rails, and only the needed ones.

- `activestorage-boot-loads-only-configured-services`: load only the configured storage services. Read; partly done.
- `prepare-callbacks-run-before-app-files-load`: `to_prepare` blocks run before app files load. Read; needs a decision.
- `bootstrap-initialize-error-reporter`: port `initialize_error_reporter`. Read.
- `boot-template-enables-compile-cache`: turn on Node's compile cache where Rails uses bootsnap. Read.
- `vite-trails-engine-boot-raises-plugin-compat`: an unconfigured Vite plugin does not stop the app. Read.
- `vite-source-dir-other-than-app-javascript-is-autoloaded`: `app/frontend` is not autoloaded. Read.

## Non-goals

- **Render speed:** RFC 0375. A fix here must not slow the hot path, but no story here exists to speed it up.
- **ViewComponent:** RFC 0281 is postponed and stays separate.
- **Types of names in a view:** they are in "Type-checking an app needs no casts".
- **Importmap and Propshaft:** out of scope for trails; Vite serves JavaScript.

## Alternatives considered

- **Two RFCs, one for views and one for engines:** the packaging stories fail as views that do not render, and both need the same tarball test.
- **Make every view helper async:** it would fix the block order, and it would change every template an app has.
- **Fix the packages one at a time by hand:** the devise and actiontext fixes were made that way, and three more packages still have the fault. The guard test is the point.

## Rollout

1. **Merge.** The finalizer assigns this RFC its number.
2. **Ingest.** `tasks ingest` publishes the RFC to the shared database.
3. **Move the stories**, one command per cluster. `<rfc>` is the numbered directory name. `tasks rehome` does not set a story's `cluster:`, so step 5 sets it to the cluster named here.

   ```bash
   # templates
   tasks rehome \
     tse-sync-block-helper-renders-in-order \
     tse-await-multi-statement-tags \
     tse-compiler-marks-template-blocks \
     tse-compiler-errors-carry-source-position \
     syntax-error-in-template-answers-empty-500 \
     tse-views-cannot-reference-app-constants \
     tse-views-reach-core-ext-predicates \
     template-date-is-ruby-date-not-js-date \
     rendering-helper-render-block-move-across \
     --to <rfc>
   ```

   ```bash
   # helpers-and-urls
   tasks rehome \
     label-and-placeholder-fallbacks-humanize-camelcase-names \
     tag-builder-multi-word-element-casing \
     layouts-generated-methods-leak-into-action-methods \
     representation-url-loses-variation-key-under-path-params \
     direct-route-blocks-read-async-associations \
     rescue-templates-print-ruby-class-path \
     lazy-url-helpers-trap-through-an-including-module \
     --to <rfc>
   ```

   ```bash
   # rebuilds-and-overlapping-renders
   tasks rehome \
     view-stays-stale-when-a-request-lands-before-its-rebuild \
     overlapping-renders-of-one-view-restore-its-state-out-of-order \
     tse-tracker-static-dependency-keeps-a-snake-case-directory \
     concurrent-template-builds-delete-each-others-output \
     --to <rfc>
   ```

   ```bash
   # packages-ship-and-load
   tasks rehome \
     engine-packages-publish-compiled-views \
     engine-views-resolve-source-not-dist \
     precompiled-views-read-their-annotation-id-at-render \
     install-migrations-copies-ts-source-not-dist \
     rich-text-model-not-seated-when-actiontext-loads \
     turbo-package-entry-requires-engine \
     gem-main-file-requires-its-railtie-when-rails-is-defined \
     bundler-require-loads-development-and-test-groups \
     engine-called-from-undefined-without-import-meta-dirname \
     --to <rfc>
   ```

   ```bash
   # boot
   tasks rehome \
     activestorage-boot-loads-only-configured-services \
     prepare-callbacks-run-before-app-files-load \
     bootstrap-initialize-error-reporter \
     boot-template-enables-compile-cache \
     vite-trails-engine-boot-raises-plugin-compat \
     vite-source-dir-other-than-app-javascript-is-autoloaded \
     --to <rfc>
   ```

4. **Settle the open questions.** The operator answers each one, or defers it to the story it blocks. That story then stays in draft and carries the question.
5. **Edit the story files**, in the same PR that sets `cluster:`. Workers read the story, not this README. Make every change under "Edits to the story files", and cut the finished work listed under "Partly done already" from those stories.
6. **Set the dependencies.** The ready queue follows `deps`, not this text.

   ```bash
   tasks set-deps engine-packages-publish-compiled-views --add precompiled-views-read-their-annotation-id-at-render,engine-views-resolve-source-not-dist
   ```

7. **Activate**: `tasks rfc-status <rfc> active`.
8. **Check each story, then mark it ready** with `tasks status-set <id> ready`, one cluster at a time:
   - Reproduce a **Reported** fault first. If it is gone, close the story as `FALSIFIED:` with the evidence. In the sweep behind this RFC, 13 of 171 stories were already fixed.
   - Give a story with no estimate an `est-loc`, and split it if it is over the 700 LOC limit.
   - `rich-text-model-not-seated-when-actiontext-loads` is already `ready` and keeps that status.
9. **Order of work.** Past the dependencies above, this is a preference. Start with `templates`, beginning with the block order. In `packages-ship-and-load`, start with the two stories that `engine-packages-publish-compiled-views` depends on. The other clusters can run in parallel.

This is the fourth of the five RFCs to activate, after "Testing an app".

## Verification

| Measure                                                                                                                                 | Now                                                        | Target                   |
| --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------ |
| Lines with a build-machine path (`grep -r "BEGIN /" --include=*.js packages/*/dist/.trails`)                                            | 47                                                         | 0                        |
| Packages that render one view in production from a packed tarball (devise, actiontext, lexxy, actionmailbox, turbo)                     | not tested                                                 | 5 of 5, in CI            |
| Template cases (synchronous block, several calls in one tag, app constant, core-ext predicate, syntax error page) that behave as in ERB | the first fails; the other 4 are reported or read, not run | 5 of 5, each with a test |
| Storage services loaded by an app that configures only Disk                                                                             | 4                                                          | 1                        |
| Stories open                                                                                                                            | 35                                                         | 0                        |

## Open questions

1. **What is `Date` in a template?** It is Ruby's `Date` today, so `new Date(iso)` raises. Recommendation: keep Ruby's `Date`, as ERB does, and make the error say so.
   Blocks: `template-date-is-ruby-date-not-js-date`.
2. **How does a view name an app constant?** Options: read it through the autoloader, or allow an import line in the template. Recommendation: the autoloader, because Rails views do the same and RFC 0213 already builds the constant table.
   Blocks: `tse-views-cannot-reference-app-constants`.
3. **How do templates reach `isPresent` and its siblings?** They can be names every template sees, or a helper module. Core extensions are not installed on native prototypes, and that ruling stays. Recommendation: a helper module, so an app's own name wins.
   Blocks: `tse-views-reach-core-ext-predicates`.
4. **What do multi-word elements look like?** SVG elements such as `linearGradient` and `foreignObject` are camelCase and must stay so. Recommendation: `tag.imgSlider()` renders `<img-slider>`, and a fixed list of SVG's camelCase elements passes through unchanged. The other option in the story is the computed key, `tag()["img-slider"]`.
   Blocks: `tag-builder-multi-word-element-casing`.
5. **Can `to_prepare` run before the app's files load?** trails loads every file at boot, by an operator ruling. Rails runs the blocks before it loads anything. Recommendation: run them first, as Rails does, if the constants those blocks read can be loaded on their own. A short trial on `examples/devise-gallery`, where the story was found, answers that. If it cannot be done, the operator rules on it.
   Blocks: `prepare-callbacks-run-before-app-files-load`.

## Changelog

- 2026-12-27: initial RFC
