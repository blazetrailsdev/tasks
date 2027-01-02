---
title: "Hash#inspect prints the symbol keys of a plain object"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: hashes-and-equality
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`inspectHash` in `packages/ruby-compat/lib/object.ts:2527` lists the pairs of a plain object with `Object.keys`, which leaves out JS symbol keys. Since trails#12000 a JS symbol is how a Ruby Symbol key is held, so `rbInspect` and `rbObjAsString` lose the pair without a word. A ruby-compat `Hash` with the same pairs prints them all. Seen in 0.1.0-alpha0.21, and the line is unchanged on main on 2026-12-30.

```ts
const o = { a: 1, [Symbol.for("b")]: 2 };
rbInspect(o); // {"a"=>1}
rbObjAsString(o); // {"a"=>1}
rbInspect({ x: o }); // {"x"=>{"a"=>1}}
```

Ruby 3.3.11 prints `{"a"=>1, :b=>2}` for `{"a" => 1, b: 2}.to_s` (`vendor/ruby/v3.3.11/hash.c:3459` `inspect_hash` walks every pair).

It reaches users through error messages that interpolate a Hash: a message that refuses a Symbol key no longer shows that key (sidekiq#19).

## Acceptance criteria

- [ ] `rbInspect` and `rbObjAsString` of a plain object print its enumerable symbol keys as Symbols, nested objects included.
- [ ] A plain object whose only keys are symbols does not print as `{}`.
- [ ] A test holds the three calls above to Ruby's output.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

Inspecting `{ a: 1, [Symbol.for("b")]: 2 }` answers `{"a"=>1}`. Ruby prints `{"a"=>1, :b=>2}`.
