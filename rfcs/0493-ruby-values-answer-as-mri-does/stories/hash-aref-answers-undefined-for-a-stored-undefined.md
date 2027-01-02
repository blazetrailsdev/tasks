---
title: "hashAref answers undefined, not nil, for a stored undefined on a plain object"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: hashes-and-equality
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`hashAref` (`packages/ruby-compat/lib/hash.ts:605`) answers a stored `undefined` differently by receiver. On a null-prototype object it answers `null`. On a plain object the last arm returns `hash[key]` as is, so the caller gets `undefined`. `hasKey` (`hash.ts:244`) treats a stored `undefined` as absent on both.

`rb_hash_aref` (`vendor/ruby/v3.3.11/hash.c:2121`) answers `nil` for an absent key, so the plain-object arm should answer `null`. The difference predates trails#12028, which kept both answers as they were; its reviewer noted it.

Converged shape of the last arm:

```ts
if (!Object.hasOwn(hash, key as PropertyKey)) return null;
return (hash as Record<string, unknown>)[key as string] ?? null;
```

The null-prototype arm is then the same code and can fold into it.

## Acceptance criteria

- `hashAref({ a: undefined }, "a")` is `null`, with a case in `packages/ruby-compat/test/hash.trails.test.ts` that fails before the change.
- The plain and null-prototype receivers share one arm.
- Callers that tested the result with `=== undefined` are checked and converged.
- The PR gives a benchmark of the changed helper before and after, and it is not measurably slower.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`hashAref({ a: undefined }, "a")` answers `undefined`.
