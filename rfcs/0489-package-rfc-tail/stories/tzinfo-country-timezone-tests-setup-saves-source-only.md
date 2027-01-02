---
title: "tzinfo-country-timezone-tests-setup-saves-source-only"
status: in-progress
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12212
claim: "2027-01-02T11:12:04Z"
assignee: "pagy-console-test-asserts-strict-module-lt"
blocked-by: null
closed-reason: null
---

## Context

Two tzinfo test files install a data source in `beforeEach` that Ruby's `setup` does not. Found in review of trails#11764, which removed the same swap from the London, Melbourne and Ruby `Time` zone tests.

- `packages/tzinfo/test/timezone.test.ts:280-284`: `beforeEach` saves `DataSource.get()`, then also calls `DataSource.set(new TZInfo.DataSources.RubyDataSource())`. Ruby's `setup` only saves `Timezone.default_dst` and `DataSource.get` (`vendor/tzinfo/v2.0.6/test/tc_timezone.rb:162-165`).
- `packages/tzinfo/test/country.test.ts:14-60`: a hand-written `CountriesTestDataSource` with three countries is installed for every test by `origDataSource = DataSource.set(new CountriesTestDataSource())`. `DataSource.set` returns the source it installed, so `afterEach` restores the test source and not the original. Ruby's `setup` is `@orig_data_source = DataSource.get` (`vendor/tzinfo/v2.0.6/test/tc_country.rb:9-15`), so its tests run against the default source, and `tc_country.rb` defines no data source class.

In both files the save in `beforeEach` and the restore in `afterEach` are Ruby's and stay: some tests call `DataSource.set(new DataSource())`.

The default source is a `RubyDataSource` once the test data is loaded, and that data includes a country index at `packages/tzinfo/test/tzinfo-data2/tzinfo/data/indexes/countries.ts`. `timezone.test.ts:275-278` shows the `beforeAll` that loads it.

## Acceptance criteria

- [ ] `beforeEach` in `timezone.test.ts` no longer calls `DataSource.set`.
- [ ] `country.test.ts` has no `CountriesTestDataSource`. Its `beforeAll` loads the test data as `timezone.test.ts` does, and its `beforeEach` is `origDataSource = DataSource.get()`.
- [ ] Any country test that fails against the default source is fixed in the port, not by restoring a test source.
- [ ] Both files pass, and `pnpm parity:test --package tzinfo` still reports every test in them OK.
