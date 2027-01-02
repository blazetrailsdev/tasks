---
title: "JSON.generate spells Floats as fpconv does"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: text-and-serialization
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`JSON.generate` in `packages/ruby-compat/lib/json.ts` spells a Float as `Float#to_s` does. json 3.0.1, the
version it cites, does not: `generate_json_float` (`vendor/json/v3.0.1/ext/json/ext/generator/generator.c`)
writes what `fpconv_dtoa` returns.

    [1e-5, 1e-7, 5e-324].to_json                # json 3.0.1: [0.00001,0.0000001,5e-324]
    JSON.generate([1e-5, 1e-7, 5e-324])         // [1.0e-05,1.0e-07,5.0e-324]

The values are equal, so only consumers of the exact text notice. Found by fuzzing.

## Acceptance criteria

- [ ] A Float is spelled as `fpconv_dtoa` spells it, including where it changes between decimal and exponent form.
- [ ] A test pins the three values above and `1e20`, `1e21` and `1.5e300`, read from json 3.0.1.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`[1e-5, 1e-7, 5e-324]` is `[0.00001,0.0000001,5e-324]` in Ruby and `[1.0e-05,1.0e-07,5.0e-324]` in trails. Ruby ran json 3.0.1, the version trails ports. It writes `1e20`, `1e21` and `1.5e300` as `1e+20`, `1e+21` and `1.5e+300`. json 3.2.0 writes all six the same way.
