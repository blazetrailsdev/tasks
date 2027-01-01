---
title: "Port ruby-jwt's readme_examples_spec.rb"
status: draft
updated: 2027-01-01
rfc: "0319-jwt"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/ruby-jwt/v3.3.2/spec/integration/readme_examples_spec.rb` has no port in `packages/jwt/test/`. It has 38 examples in 569 lines that run the README's code end to end. v3.3.2 rewrote much of it (367 changed lines), and it did not fit the version bump's size ceiling.

RFC 0268 left the file out because `parity:test` reads only `spec/jwt` (`testPath` of `ruby-jwt` in `vendor/sources.ts`). So the gates do not count it either way.

## Acceptance criteria

- The examples are ported to `packages/jwt/test/integration/readme-examples-spec.test.ts` under their upstream names and pass. An example that needs something trails does not have, such as the `jwt-eddsa` gem, is skipped with its reason.
- `extraTestPaths` for `ruby-jwt` is set if it makes `parity:test` count the file, and the PR says which was done.
