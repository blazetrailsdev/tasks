---
rfc: "0000-app-testing"
title: "Testing an app"
status: draft
created: 2026-12-27
updated: 2026-12-27
owner: "@deanmarano"
packages:
  - actionmailer
  - actionpack
  - activemodel
  - activerecord
  - activesupport
  - rackup
  - trailties
  - vitest-matchers
clusters:
  - parallel-tests
  - test-classes
  - assertions-tell-the-truth
related-rfcs:
  - "0357-trailties"
  - "0299-activesupport"
  - "0061-ci-failures"
  - "0136-trailmap"
  - "0206-minitest-port-and-assertions-to-expect"
  - "0284-npm-dependency-upgrades"
  - "0403-agent-dev-loop-round-2"
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number when this lands on main. -->

# RFC — Testing an app

## Summary

An app's tests should fail when the app is wrong, and only then. Today two emptiness checks pass when they should fail, a missing `await` turns a redirect into a rendered page, and test files in a new app cannot run in parallel. This RFC takes 20 open stories about the test setup, test classes and assertions that trails gives an app.

## Motivation

Every story below was read, and every claim was compared with trails `main` at `1ed6a286ce` (2026-12-27). Three words say how far each fault was confirmed:

- **Ran:** the fault was reproduced by running that commit.
- **Read:** the code at that commit still has the shape the story describes. It was not run.
- **Reported:** only the story says so. Neither the cause nor the symptom was confirmed.

**Checks that cannot fail (read).** `toBeEmpty` (`packages/vitest-matchers/lib/index.ts:91`) treats the promise from an async `isEmpty()` as true, so it passes for any relation. Its negated form passes for `null`.

**A missing `await` changes the response (ran).** An action that calls `this.redirectTo(…)` without `await` goes on to its implicit render. In my run it raised `MissingExactTemplate` where Rails answers 302.

**Test classes that are not there (ran).**

- After `import "@blazetrails/actionpack/testing"`, `ActionController.TestCase` is `undefined`, so a class cannot extend it.
- Importing `activesupport`'s `testing/autorun` outside a Vitest run raises.

**Tests in a new app run one file at a time (ran).** The generated `vite.config.ts` still sets `fileParallelism: false`. trails#11713 added one database per worker for `bin/trails test` with forked workers. A plain `vitest` run does not use it.

The stories with an estimate add up to 980 LOC. 7 of the 20 have no estimate, so that total is a floor, not a forecast.

### Where the stories come from

The stories sit in these package RFCs until they are moved: 0357-trailties (8), 0291-actionpack (4), 0299-activesupport (4), 0296-activerecord (2), 0365-vitest-matchers (2).

## Design

### Rules for every story

- An assertion fix needs two tests: one that passes, and one that shows the assertion failing on the wrong value.
- A test-class fix runs from a generated app or a packed package, not only from trails' own suite, which seats many constants as a side effect.
- Vitest keeps the workers. trails ports what Rails does inside a worker, and does not port Rails' process pool.

### Partly done already

- `integration-test-app-recurses-without-override`: an `IntegrationTest` with no `app` override now answers 200 (ran). Left: a test that holds this, and deleting the override in `examples/chatter/test/test-helper.ts`.
- `generated-app-gives-each-vitest-worker-its-own-test-database` and `maintain-test-schema-still-races-parallel-workers-on-a-fresh-db`: done for `bin/trails test` by trails#11713. Left: a plain `vitest` run and `fileParallelism: false`.
- `create-and-load-schema-rebuilds-every-test-database`: databases are now prepared once per worker, and the copies can be switched off as a whole. Left: choosing which databases get a copy.
- `assertion-default-messages-evaluate-on-the-passing-path`: most messages are lazy now. Five are still built up front in `packages/activesupport/lib/testing/assertions.ts` (lines 748, 761, 791, 947 and 953).

### Duplicate pair

`action-mailer-integration-test-hook-loads-test-helper` and `action-mailer-railtie-integration-test-guard-converges` describe the same `if` in `packages/trailties/lib/trailties/action-mailer.ts`. One PR should close both. Active Job had the same `if` and no longer does, which shows the fix. Keep the second story in draft, so that nobody claims it alone.

`converge-integration-test-helper-loads-to-one-site` (RFC 0357, blocked) asks for more: one place that loads all the test helpers. It waits for an operator ruling. Dropping the `if` does not need that ruling and does not get in its way.

### Edits to the story files

- `assertion-messages-render-values-through-mu-pp`: limit it to the assertions that RFC 0206 keeps, if the operator agrees with question 3.
- `unawaited-redirect-to-falls-through-to-implicit-render` and the two per-worker database stories: record the operator's answers to questions 1 and 2.

### Work in other RFCs

- **RFC 0206 (draft)** replaces the Minitest helpers with Vitest's `expect` and deletes them from `packages/activesupport/lib/testing/assertions.ts`. The five eager messages listed above are all in helpers it deletes. It also adds matchers to `packages/vitest-matchers/lib/index.ts`, the file both `toBeEmpty` stories change. See question 3.
- `read-story-fixtures-through-accessors` (RFC 0136, ready) depends on `autorun-test-context-augments-vitest-runner`. That story is 30 LOC and depends on nothing, so do it first.
- `trailties-lanes-slower-after-vitest-5` (RFC 0061, blocked) depends on `mountable-engine-loads-twice-when-the-framework-is-external`. It is about slow CI, not a failure, so it can wait for this RFC. Do that one second.
- `autorun-seats-bodies-with-settestfn-once-vitest-fixes-it` (RFC 0284, blocked) and `autorun-runs-setup-and-teardown-method-lists` (RFC 0206, draft) change `testing/autorun.ts`, as two stories here do.

### `parallel-tests` (6)

Test files can run side by side, each worker with its own data.

- `generated-app-gives-each-vitest-worker-its-own-test-database`: a new app runs its test files in parallel. Ran; partly done.
- `maintain-test-schema-still-races-parallel-workers-on-a-fresh-db`: the first run on a fresh checkout does not race. Read; partly done.
- `create-and-load-schema-rebuilds-every-test-database`: an app can choose which databases each worker copies. Read; partly done. Moved here from the Active Record theme, because it only affects test workers.
- `trails-new-test-setup-prebuilds-vite-assets`: build Vite assets once, before the workers start. Read.
- `vi-mock-reaches-booted-app-modules`: `vi.mock` reaches modules the booted app has loaded. Reported.
- `mountable-engine-loads-twice-when-the-framework-is-external`: an engine's files load once under Vitest. Reported.

### `test-classes` (9)

Rails' test classes and hooks are present, in any import order.

- `actionpack-testing-entry-leaves-actioncontroller-testcase-undefined`: the testing entry defines `ActionController.TestCase`. Ran.
- `integration-test-app-recurses-without-override`: `IntegrationTest` works with no `app` override. Ran; partly done.
- `test-help-loads-test-cases-before-app-before-setup-modules`: an app's own setup is included before the test cases load. Read.
- `action-mailer-integration-test-hook-loads-test-helper`: the mailer hook loads its helper itself. Read.
- `action-mailer-railtie-integration-test-guard-converges`: the same `if`, seen from the railtie. Read.
- `system-test-case-answers-route-helpers-by-name`: a system test can call `postsPath()`. Read.
- `system-tests-log-cannot-expire-connection-from-rackup-thread`: system tests do not log a connection-owner error. Reported.
- `autorun-import-outside-vitest-throws`: importing `autorun` in a plain script does not raise. Ran.
- `autorun-test-context-augments-vitest-runner`: the test context's `testCase` is typed. Read.

### `assertions-tell-the-truth` (5)

A wrong value fails the test, with a message that shows it.

- `to-be-empty-passes-on-an-async-is-empty`: `toBeEmpty` does not pass on a promise. Read.
- `not-to-be-empty-passes-on-a-missing-value`: `not.toBeEmpty` fails on `null`. Read.
- `unawaited-redirect-to-falls-through-to-implicit-render`: a redirect counts as soon as it is called. Ran.
- `assertion-messages-render-values-through-mu-pp`: failure messages show values as Minitest does. Read.
- `assertion-default-messages-evaluate-on-the-passing-path`: a passing assertion builds no message. Read; partly done.

## Non-goals

- **How long trails' own tests take:** RFC 0403 owns test startup and the shared `dist` build in the trails repo. This RFC is about apps.
- **Flaky or red trails CI jobs:** RFC 0061.
- **Porting Minitest:** trails uses Vitest's `expect` plus `@blazetrails/vitest-matchers`. No story here adds a Minitest package.
- **The files `trails new` writes under `test/`:** those are in "A new app works as generated", except the parallel setting, which stays with the database work it depends on.

## Alternatives considered

- **Leave the parallel stories to RFC 0403:** it speeds up work on trails. An app's `vite.config.ts` and its worker databases are product behavior.
- **Port Rails' process pool:** Vitest already starts and feeds the workers. Two pools would compete for the same files.
- **Lint for a missing `await` and leave `redirectTo` async:** generated apps have that lint rule, but it does not help an app without it, and the response would still differ from Rails.

## Rollout

1. **Merge.** The finalizer assigns this RFC its number.
2. **Ingest.** `tasks ingest` publishes the RFC to the shared database.
3. **Move the stories**, one command per cluster. `<rfc>` is the numbered directory name. `tasks rehome` does not set a story's `cluster:`, so step 5 sets it to the cluster named here.

   ```bash
   # parallel-tests
   tasks rehome \
     generated-app-gives-each-vitest-worker-its-own-test-database \
     maintain-test-schema-still-races-parallel-workers-on-a-fresh-db \
     create-and-load-schema-rebuilds-every-test-database \
     trails-new-test-setup-prebuilds-vite-assets \
     vi-mock-reaches-booted-app-modules \
     mountable-engine-loads-twice-when-the-framework-is-external \
     --to <rfc>
   ```

   ```bash
   # test-classes
   tasks rehome \
     actionpack-testing-entry-leaves-actioncontroller-testcase-undefined \
     integration-test-app-recurses-without-override \
     test-help-loads-test-cases-before-app-before-setup-modules \
     action-mailer-integration-test-hook-loads-test-helper \
     action-mailer-railtie-integration-test-guard-converges \
     system-test-case-answers-route-helpers-by-name \
     system-tests-log-cannot-expire-connection-from-rackup-thread \
     autorun-import-outside-vitest-throws \
     autorun-test-context-augments-vitest-runner \
     --to <rfc>
   ```

   ```bash
   # assertions-tell-the-truth
   tasks rehome \
     to-be-empty-passes-on-an-async-is-empty \
     not-to-be-empty-passes-on-a-missing-value \
     unawaited-redirect-to-falls-through-to-implicit-render \
     assertion-messages-render-values-through-mu-pp \
     assertion-default-messages-evaluate-on-the-passing-path \
     --to <rfc>
   ```

4. **Settle the open questions.** The operator answers each one, or defers it to the story it blocks. That story then stays in draft and carries the question.
5. **Edit the story files**, in the same PR that sets `cluster:`. Workers read the story, not this README. Make every change under "Edits to the story files", and cut the finished work listed under "Partly done already" from those stories.
6. **Set the dependencies.** No story here has to wait for another.
7. **Activate**: `tasks rfc-status <rfc> active`.
8. **Check each story, then mark it ready** with `tasks status-set <id> ready`, one cluster at a time:
   - Reproduce a **Reported** fault first. If it is gone, close the story as `FALSIFIED:` with the evidence. In the sweep behind this RFC, 13 of 171 stories were already fixed.
   - Give a story with no estimate an `est-loc`, and split it if it is over the 700 LOC limit.
9. **Order of work.** Past the dependencies above, this is a preference. Start with `assertions-tell-the-truth`. Fixing `toBeEmpty` can turn existing trails tests red; fix what those tests reveal, or file it, before going on. Then do the other two clusters in parallel.

This is the third of the five RFCs to activate, after "Active Record: silent wrong answers and second databases".

## Verification

| Measure                                                                                                                               | Now                                      | Target   |
| ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | -------- |
| Ways `toBeEmpty` passes on a wrong value (async receiver; negated on `null`)                                                          | 2                                        | 0        |
| `fileParallelism: false` in a generated app                                                                                           | 1                                        | 0        |
| Fresh-checkout runs of a generated app with at least 12 test files and four workers that pass, out of 20                              | not measured                             | 20 of 20 |
| Rails test classes that are defined after importing the testing entry (`ActionController.TestCase`, `ActionDispatch.IntegrationTest`) | 1 of 2                                   | 2 of 2   |
| Un-awaited `redirectTo` calls that answer 302, with and without a flash message                                                       | fails without one; not measured with one | both     |
| Stories open                                                                                                                          | 20                                       | 0        |

## Open questions

1. **Does a plain `vitest` run get one database per worker, or only `bin/trails test`?** Recommendation: both, because people also run `vitest` from editors and scripts.
   Blocks: `generated-app-gives-each-vitest-worker-its-own-test-database` and `maintain-test-schema-still-races-parallel-workers-on-a-fresh-db`.
2. **How should `redirectTo` count as done before its promise settles?** It can set the response before its first `await`, or the action can wait for promises it started. Recommendation: the first, since Rails sets `response_body` synchronously.
   Blocks: `unawaited-redirect-to-falls-through-to-implicit-render`.
3. **Fix the assertion messages, or wait for RFC 0206 to delete the helpers?** Rails' own assertions, such as `assertDifference`, stay either way and still need Minitest's rendering of values. Recommendation: do `assertion-messages-render-values-through-mu-pp` for the assertions that stay, and leave `assertion-default-messages-evaluate-on-the-passing-path` in draft. Close it when RFC 0206 deletes its helpers, or do it if RFC 0206 is dropped.
   Blocks: both assertion-message stories.

## Changelog

- 2026-12-27: initial RFC
