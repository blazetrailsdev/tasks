---
title: "devise-helper-first-request-near-timeout"
status: in-progress
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12209
claim: "2027-01-02T10:11:51Z"
assignee: "build-views-strict-locals-render-test-nears-its-timeout"
blocked-by: null
closed-reason: null
---

## Context

`packages/devise/test/helpers/devise-helper.test.ts:42`, "test errors.messages.not_saved with
single error from i18n", timed out at 5000ms in Active Record SQLite Tests (3) on trails#12097
([job log](https://github.com/blazetrailsdev/trails/actions/runs/52880960127/job/163710808879)). That PR
changes only type annotations in Devise. 567 other tests in the shard passed.

It is the first test in its file, so it renders the first page. Run alone on a developer
machine it took 4434ms, and the second test took 247ms, so a slower runner crosses the limit.
What the 4 seconds are spent on was not traced; first-use module loading, route drawing and
template compiling are the candidates.

## Findings

Measured in-process, warm disk, for the first test's work: 260 ms to draw the routes (the first path
helper loads them), 935 ms for the first `GET` against 16 ms for the second (controller modules,
template compiling through TypeScript, the first JSDOM), and 364 ms for the first form submit
against 82 ms for the second. Module loading and compiling dominate the profile, no single call does.

`packages/devise/test/support/integration.ts` now makes one request in a `beforeAll`, which has the
project's 30 s hook limit. The first test went from 2499 ms to 487 ms. Over nine CI shard logs the
other Devise tests above 3 s are generator, mailer and `db:test:prepare` tests that compile or boot an
app and already set limits of 60 s or more.

## Acceptance criteria

- What the first request in the file spends its time on is measured and recorded here.
- The test passes with a clear margin under the default timeout, by making that work cheaper or
  by doing it in setup, and not by raising the timeout for this one test alone.
- Other Devise test files whose first test takes over 3 seconds are treated the same way.
