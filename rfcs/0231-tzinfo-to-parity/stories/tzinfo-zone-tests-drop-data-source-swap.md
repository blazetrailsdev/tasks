---
title: "Zone tests drop the data source swap Ruby does not have"
status: done
updated: 2026-12-23
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11764
claim: "2026-12-23T16:02:59Z"
assignee: "tzinfo-zone-tests-drop-data-source-swap"
blocked-by: null
closed-reason: null
---

## Context

`packages/tzinfo/test/timezone-london.test.ts:22-34`, `packages/tzinfo/test/timezone-melbourne.test.ts:22-34` and `packages/tzinfo/test/ruby-time-timezone.test.ts:7-18` save the current data source, set a new `RubyDataSource`, and restore the original in `afterAll`.

Ruby has none of this. `tc_timezone_london.rb`, `tc_timezone_melbourne.rb` and `tc_ruby_time_timezone.rb` in `vendor/tzinfo/v2.0.6/test/` have no `setup` or `teardown` and never name `DataSource`. They rely on `DataSource.get` building the default, which is a `RubyDataSource` once `require 'tzinfo/data'` succeeds (`vendor/tzinfo/v2.0.6/lib/tzinfo/data_source.rb:145-154`). `createDefaultDataSource` in `packages/tzinfo/lib/data-source.ts` does the same after the data is loaded, so the swap has no effect.

trails#11748 removed the same swap from `packages/tzinfo/test/timezone-new-york.test.ts`, and its 3 tests pass without it. The converged setup keeps only the awaited load:

```ts
beforeAll(async () => {
  Object.assign(TZInfo.loadPath, loadPath);
  await TZInfo.DataSources.RubyDataSource.load();
});
```

## Acceptance criteria

- [ ] `timezone-london.test.ts`, `timezone-melbourne.test.ts` and `ruby-time-timezone.test.ts` have no `origDataSource`, `DataSource.set` or `afterAll`, and their `beforeAll` matches `timezone-new-york.test.ts`.
- [ ] All three files pass, and `pnpm parity:test --package tzinfo` still reports every test in them OK.
