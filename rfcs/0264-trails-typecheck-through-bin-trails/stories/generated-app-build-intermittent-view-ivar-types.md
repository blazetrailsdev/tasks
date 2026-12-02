---
title: "trails build in a generated app intermittently loses view ivar types"
status: closed
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: "2026-12-02T04:56:39Z"
assignee: "generated-app-build-intermittent-view-ivar-types"
blocked-by: null
closed-reason: "FALSIFIED / not reproducible: 60 trails build runs passed (serial, loaded-parallel, mktemp-dir, full-script; findings in the story body) and no later failing log exists (no other story or CI-failure record cites the TS2339 'post' on View error). The one sighting was on an in-flux trails#10976 worktree. The side finding (appModelsPlugin rooting models by the bare name Base) was fixed by trails#11010, and trails#10993 removed the generated app's prepare views build named as a stale-shim candidate. Reopen with a failing log if it recurs"
---

## Context

While fixing trails#10976's Generated App Tests, one local run of `scripts/generated-app-smoke.sh` failed at `pnpm build` (`trails build && cp -R bin dist/`). Every scaffolded view reported `error TS2339: Property 'post' does not exist on type 'View'` (`app/views/posts/*.html.tse`).

Running `trails build` again in the same generated app, including from a clean `.trails`, passed. Two later full runs of the script passed as well. The in-place typed shims (`.trails/views/posts/show.html.tse.ts`) did declare `"post"` on `View` afterwards.

The cause was not found. Candidates:

- stale `.d.ts` shims from an earlier step (`vitest run` or the `prepare` views build) being read before the typed in-place build (`buildViews({ inPlace: true, types: true })`, `packages/trails-tsc/lib/build-views.ts`) rewrote them;
- the order of the bind passes against the booted application in `buildAutoload` (`packages/trails-tsc/lib/build-autoload.ts`).

## Acceptance criteria

- [ ] Reproduce the failure, for example by running the smoke script's steps up to `pnpm build` in a loop, and name the step that leaves the stale state.
- [ ] Fix it so `trails build` is deterministic after any earlier generator or test step.
- [ ] Add a regression test that fails before the fix.

## Reproduction attempts (2026-12-02)

Not reproduced on trails `main` at 64b4ef3801 (Node 26.13.0, load average 3 to
30). Every run below passed `trails build` with no `TS2339`:

- 14 serial builds, each from a restored snapshot of the app as the smoke
  script leaves it right before `pnpm build`.
- 30 builds from the same snapshot, six at a time, with 20 busy loops running.
- 6 builds from the snapshot copied into `mktemp -d` directories, since the
  script's default work directory has a random name.
- 9 full runs of the script's steps from `trails new` through `pnpm build`
  (a tenth iteration stopped earlier, at `pnpm install`, on a
  registry release-age policy).

What the attempts rule out:

- **Stale shims from an earlier step.** `trails generate scaffold` already
  writes `.trails/views/posts/*.tse.ts` and `.d.ts` (`compileViews` in
  `packages/trailties/lib/generators/tse.ts`), and those shims do declare
  `"post"`. The typed in-place build then removes the whole output directory
  before it writes anything (`clearOutViews`,
  `packages/trails-tsc/lib/build-views.ts`), so it cannot read them.
- **Varying state before the build.** Two full runs left byte-identical trees
  before `pnpm build`, apart from `config/master.key`,
  `config/credentials.yml.enc`, migration timestamps and the sqlite files.
- **Timing and the work directory's name.** See the parallel and `mktemp` runs.
- **A second writer.** `typecheck` (`packages/activerecord-cli/lib/tsc-wrapper/cli.ts`)
  reads the shims from disk and regenerates nothing.

Not ruled out: the failure was seen while trails#10976 was still being
changed, so the packed tarballs may have mixed an old `trails-tsc` with a new
`activerecord-cli`; or TypeScript 7's checker answered differently on that run.
Neither leaves anything to fix without a failing log.

One thing found on the way, not shown to be the cause: `appModelsPlugin`
(`packages/activerecord-cli/lib/ts-plugin.ts`) follows `extends` by bare class
name from `Base`, so `ApplicationController extends ActionController.Base`,
`ApplicationJob` and `ApplicationMailer` are registered as models and every
controller is virtualized (it gains
`export interface PostsController { constructor: typeof PostsController }`).
`openapi-aliases-lost-in-virtualized-files` describes the same thing in trailmap.
