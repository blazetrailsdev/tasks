---
title: "create-and-update-all-store-what-an-async-dump-with-a-sync-load-answers"
status: ready
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Mutable.cast` is `this.deserialize(this.serialize(value))` (`packages/activemodel/lib/type/helpers/mutable.ts:6-8`), and `Serialized#serialize` answers a promise when the coder's `dump` does (`packages/activerecord/lib/type/serialized.ts`, `serialize`). `Serialized#deserialize` waits for a promise, so the cast value is itself a promise. With a coder whose `dump` is async and whose `load` is sync, such as `{ dump: async (v) => "D:" + v, load: (v) => v }`, `create` and `updateAll` raise `can't cast Promise`.

Found in review of trails#12200, where `updateAll` and `insertAll` were made to store what `create` stores.

Rails' `Mutable#cast` is `deserialize(serialize(value))` (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/type/helpers/mutable.rb:7-9`) and its `Serialized#serialize` dumps through the coder and answers the stored value (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/type/serialized.rb`), so every coder works on every write path.

## Acceptance criteria

- [ ] `create`, `save`, `updateAll`, `insertAll` and `upsertAll` store the dumped value for a coder whose `dump` is async and whose `load` is sync
- [ ] An attribute read after `create` answers the loaded value, not a promise
- [ ] A coder that is sync both ways gains no extra await
- [ ] Tests in `packages/activerecord/test/cases/serialized-attribute.trails.test.ts` fail before the change
