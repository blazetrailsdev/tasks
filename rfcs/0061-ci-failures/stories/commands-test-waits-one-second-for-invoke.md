---
title: "commands.trails.test.ts waits for invoke itself, not for one second"
status: draft
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/test/commands.trails.test.ts:58`, "does not end the process while the command is running", failed once in Trailties Tests (6) on trails#12221 (run 53327688257, job 165151232772, 2027-01-02):

    AssertionError: expected "vi.fn()" to be called at least once

The PR did not touch this test or `packages/trailties/lib/commands.ts`. The test passed locally and on the next CI run.

The test starts `load("server")` without awaiting it, then runs `await vi.waitFor(() => expect(invoke).toHaveBeenCalled())`. `vi.waitFor` gives up after 1000 ms by default. In that time `rbFLoad` has to load `lib/commands.ts` and reach `await invoke(command, rbArgv())`. The file took 1549 ms in the failing run, so the likely cause is a slow load on a busy runner. This was not reproduced, so it is not proven.

The other four tests in the file await `load` and have no such limit.

## Acceptance criteria

- [ ] The cause is confirmed, for example by delaying the load by more than one second and seeing the same assertion fail.
- [ ] The test waits for the call to `invoke` itself, such as a promise the mock resolves when it is called, and not for a fixed time. Raising the `waitFor` timeout alone does not close this story.
- [ ] The test still fails if `commands.ts` calls `exit` before `invoke` settles.
- [ ] The test's name is unchanged.
