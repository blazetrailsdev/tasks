---
title: "Move the workspace to playwright 1.65 with the WebKit playground smoke green"
status: blocked
updated: 2026-12-25
rfc: "0284-npm-dependency-upgrades"
cluster: website
packages: ["website", "browser-runtime", "actiontext"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11775
claim: "2026-12-23T22:14:33Z"
assignee: "one-owner-table-for-generated-dependency-ranges"
blocked-by: "Waits only for the operator to open the playground, chat included, in a current Safari, in a normal and a private window, and record the result. The other criteria are met: main is on playwright 1.66.1 with all three smokes green (trails#11794). The pushManager page kill was a fault of Playwright's WebKit build (microsoft/playwright#44703, fixed) and the smoke no longer works around it. A rejected getDirectory() already falls back to memory (trails#11775)."
closed-reason: null
---

## Context

The 2026-12-08 sweep (trails#11286) left playwright and playwright-core at
1.60.0 in every importer: the lockfile resolves one version, and
`packages/website` and `examples/browser-sqlite` pin `1.60.0` exact. The sweep
first moved every importer but the website to 1.65.2. With the website on 1.65.2,
`Playground smoke (webkit)` in `playground.yml` failed on two consecutive pushes
(8a3d8ee, 66b22ea) while chromium and firefox passed:

```text
The app list did not load: Error: Error: The operation failed for an unknown transient reason (e.g. out of memory).
Error: the app did not boot
```

The first line is logged by `packages/website/playground/src/host/main.ts:1281`
when the app-list read rejects. The message is WebKit's `UnknownError`
`DOMException`, which its storage back ends (IndexedDB, OPFS) raise. The
workflow installs the browser build that the website's playwright version
ships, so 1.65.2 brought a newer WebKit. With the website back on 1.60.0 and monaco-editor still on 0.58 (run
48232607179, commit 79171cb), `playground:smoke` passed on WebKit, so the
playwright 1.65 WebKit build is the trigger and monaco is ruled out. Why that
build rejects the read is not explained, and the same WebKit change may reach
real Safari users of the playground.

`examples/browser-sqlite` is held at `1.60.0` with the website: `playground.yml`
installs the browsers of the website's playwright version (`:53`, `:83`) and
then runs that example's smoke against them (`:112`), so the two pins must
match. With the example on 1.65.2 its smoke failed on all three browsers with
`Executable doesn't exist`.

A workspace split between 1.60.0 and 1.65.2 does not hold either. On run
48305646135 `examples/chat` resolved 1.60.0 beside packages on 1.65.2: Examples
Type Check failed on two `Page` / `Locator` types, and Chat System Tests failed
with `Executable doesn't exist`, since CI installs the root `playwright-core`
version's browsers (`.github/workflows/ci.yml:1033`). So the move is one
version for the whole workspace. On 1.65 `Unboxed` is reworked, and
`SystemTestHost#evaluate` in `packages/actiontext/lib/system-test-helper.ts`
no longer accepts a `Page` through its generic `evaluate<A>`; typing the
argument as the `string` it passes compiled.

## Acceptance criteria

- [ ] The failure is reproduced on playwright 1.65.x WebKit and its cause named:
      which storage call in the app-list read rejects, and whether it is the
      WebKit build, the headless profile playwright gives it, or trails' code.
- [ ] Whether a current Safari release shows the same error is checked and
      recorded; if it does, the playground handles it for users, not only in the
      smoke test.
- [ ] Every importer, the root `playwright-core` included, resolves one
      playwright 1.65.x version, and typecheck, the system test lanes and all
      three `Playground smoke` jobs are green on it.
- [ ] `examples/browser-sqlite` moves with the website, and `playground.yml` no
      longer depends on two manifests agreeing by hand (one resolves the version
      from the other, or a check fails when they differ).

## Definition of done

Skipping WebKit in the smoke matrix, or retrying until it passes, does not
close this story.
