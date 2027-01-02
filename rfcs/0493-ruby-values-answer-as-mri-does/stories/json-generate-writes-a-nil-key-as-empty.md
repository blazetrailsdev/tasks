---
title: "JSON.generate writes a nil key as an empty string"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: text-and-serialization
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/json.ts`, `hashPairs` (`dist/json.js:324` in 0.1.0-alpha0.21) names each key of a `Hash` with `String(key)`, so a `null` key is written `"null"`. Ruby's `json_object_i` (`vendor/ruby/v3.3.11/ext/json/generator/generator.c:837`) writes the key's `to_s`, and `nil.to_s` is `""`.

```ts
import { Hash } from "@blazetrails/ruby-compat/hash";
import { JSON } from "@blazetrails/ruby-compat/json";
const hash = new Hash<unknown, unknown>();
hash.set(null, 1);
JSON.generate([hash]); // [{"null":1}]
```

Ruby 3.3.11 with json 3.0.1: `JSON.generate([{nil => 1}])` is `[{"":1}]`. `JSON.prettyGenerate` has the same defect. `false` and Integer keys already agree with Ruby.

Found in review of blazetrailsdev/sidekiq#21. The fuzzer there lists it in `fuzz/known.ts` under this story's id; delete that entry when the fixed release is taken.

## Acceptance criteria

- [ ] `JSON.generate` and `JSON.prettyGenerate` write a `null` key of a `Hash` as `""`.
- [ ] A test covers `null`, `false`, Integer and Symbol keys against Ruby's output.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

Ruby writes `""`; trails writes `"null"`.
