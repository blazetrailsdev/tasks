---
title: "ruby-compat: a header field writes the members of every Enumerable"
status: ready
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`set_field` and `append_field_value` branch on `when Enumerable` (`vendor/ruby/v3.3.11/lib/net/http/header.rb:270-296`), so every Enumerable is written member by member. trails' `setField` and `appendFieldValue` (`packages/ruby-compat/lib/net/http/header.ts`) test `Array.isArray(val) || val instanceof Set`, and any other Enumerable is written as its `to_s`.

| `res["x"] =` | Ruby stores       | trails stores    |
| ------------ | ----------------- | ---------------- |
| `1..3`       | `["1", "2", "3"]` | `["1..3"]`       |
| `{"a" => 1}` | `["a", "1"]`      | `["{\"a\"=>1}"]` |

`HeaderFieldValue` admits neither, so only an untyped caller reaches this. `rbObjIsKindOf(val, Enumerable)` answers false for an Array, a Set, a Map and a Range today, so it cannot stand in for the test as it is. Found in the review of trails#12201.

Converged shape: one `Enumerable` test, as Ruby's `when Enumerable`, with the members read through `each`. A Hash yields its `[key, value]` pairs, which the recursion flattens.

## Acceptance criteria

- [ ] `set` and `addField` store the members of a Range, a Hash (a plain object, a `Map` and a ruby-compat `Hash`) and an object that includes `Enumerable`, as `header.rb:270-296` does.
- [ ] An Array, a Set, nil, a boxed Float and a binary String (`Uint8Array`) keep their current answers.
- [ ] `HeaderFieldValue` admits what the methods take.
- [ ] A trails test covers each case, with values checked against net-http 0.4.1 (`ruby --disable-gems`: an installed net-http gem replaces it).
