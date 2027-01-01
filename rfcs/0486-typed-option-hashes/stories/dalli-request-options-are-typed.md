---
title: "Dalli client methods name their request options"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: other-packages
packages: ["dalli"]
deps: ["form-field-helpers-type-their-options"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

22 parameters of `Client` in `packages/dalli/lib/client.ts` are open hashes, and 37 more are in the classes behind it. Dalli documents the keys in comments in `vendor/dalli/v5.5.0/lib/dalli/client.rb`:

- every method: `p_token`, `l_token` (`validate_routing_tokens!`);
- `delete`, `delete_multi`: `invalidate`, `tombstone_ttl`, `drop_value`. Ruby raises if `tombstone_ttl` is given without `invalidate`;
- `get_with_metadata`: `return_cas`, `return_hit_status`, `return_last_access`, `return_ttl_remaining`, `skip_lru_bump`, `vivify_ttl`, `recache_ttl`;
- writes: `raw`, `compress` and others. They are read in `protocol/value_serializer.rb` and `protocol/value_compressor.rb`, which this story must read in full.

The client's own options are listed in the `DEFAULTS` of `protocol/connection_manager.rb`, `value_compressor.rb`, `value_serializer.rb` and `value_marshaller.rb`, and in `client.rb`.

## Acceptance criteria

- There is one type for each group: routing, read, write, delete, metadata and client options. Each client method takes the one its Ruby reads.
- All six are read and dropped: Dalli reads the keys it knows and ignores the rest. Each is open or closed as RFC question 1 settles it. If closed, a misspelled key is rejected in the type test.
- The classes behind it take the same types, not `Record`.
- `tombstoneTtl` without `invalidate: true` is a type error, as it is an `ArgumentError` in Ruby.
- `packages/dalli/dx-tests/readme.test-d.ts` covers `set` with `raw`, `delete` with a tombstone, and the rejected tombstone call.
- No run-time change.
