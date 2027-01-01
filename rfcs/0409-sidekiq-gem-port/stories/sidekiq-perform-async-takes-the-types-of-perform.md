---
title: "performAsync and its relatives take the argument types of perform"
status: in-progress
updated: 2027-01-01
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-closeout
packages: ["sidekiq"]
deps: ["sidekiq-type-tests-cover-the-public-api"]
deps-rfc: []
est-loc: 200
priority: null
pr: sidekiq#25
claim: "2027-01-01T15:24:48Z"
assignee: "sidekiq-perform-async-takes-the-types-of-perform"
blocked-by: null
closed-reason: null
---

## Context

`performAsync` and its relatives take `unknown[]` in `JobClassMethods` and `Setter` (`lib/sidekiq/job.ts`, sidekiq repository). TypeScript therefore accepts any arguments, whatever the job's `perform` declares:

```ts
class HardJob extends Job.Base {
  override perform(name: string, count: number): void {}
}
await HardJob.performAsync(5, "bob"); // compiles, and fails when the job runs
```

Ruby cannot check this. TypeScript can, by inferring the arguments from the class it is called on, for example with a `this` parameter and `Parameters<InstanceType<T>["perform"]>`. That form has not been tried here.

Three things make it more than a one-line change:

- **Arguments go through JSON.** `perform` receives what `JSON.parse` returns, so a parameter typed `Date` or `Map` is wrong even when the caller passes one. Strict arguments reject most of these at run time.
- **`set(...)` returns a `Setter`**, which does not know the job class it was built for.
- **`performBulk` takes a list of argument lists**, and `performIn` and `performAt` take an interval first.

The two declarations also disagree today: `performIn` is `Promise<string | null>` on the class and `Promise<string | true | null>` on `Setter`.

## Acceptance criteria

- [ ] `performAsync`, `performInline`, `performSync`, `performIn`, `performAt` and `performBulk` take the argument types of the job's own `perform`, on the class and after `set(...)`.
- [ ] Optional, defaulted and rest parameters of `perform` work, and so does a job whose `perform` takes none.
- [ ] A class that uses `include(klass, Job)` without `Job.Base`, and a class known only as `JobClass`, still compile.
- [ ] The PR states what happens to a `perform` parameter that JSON cannot carry: rejected by the types, or left to the strict-arguments check, and why.
- [ ] `performIn` and `performAt` have one return type on the class and on `Setter`, and it matches what they return.
- [ ] Type tests cover each of these, with `@ts-expect-error` for a wrong type, a missing argument and an extra one.
- [ ] Types only: no run-time behaviour changes, and `parity:api` and `parity:test` stay at 100%.
