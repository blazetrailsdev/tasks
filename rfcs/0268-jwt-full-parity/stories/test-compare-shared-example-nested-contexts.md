---
title: "test-compare-shared-example-nested-contexts"
status: in-progress
updated: 2026-12-07
rfc: "0268-jwt-full-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11234
claim: "2026-12-07T16:24:23Z"
assignee: "ruby-compat-asn1-enumerated-and-config-crl-dp"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/test-compare/extract-ruby-tests.rb` `materialize_shared_example` (around :680-693) stamps each shared-example test with the call site's `@describe_stack` and drops the nested `context`s the shared body defines. So `vendor/ruby-jwt/v3.3.1/spec/jwt/jwk/rsa_spec.rb:197,206,214` (`context 'when public parameters (e, n) are given'` etc. inside `shared_examples 'creating an RSA object from complete JWK parameters'`) is recorded as `.create_rsa_key_using_der > creates a valid RSA object ...`. The port has to flatten those contexts, which leaves two identically named `it`s in one describe (`packages/jwt/test/jwk/rsa-spec.test.ts`, trails#11228).

The fix is `ancestors = @describe_stack + t[:ancestors]`. Tried in trails#11228: it moves 4 ruby-compat tests and the jwt `rsa_spec` arms to "wrong describe", so the ports have to be re-nested in the same PR.

## Acceptance criteria

- The shared-example cases keep the shared body's nested ancestors.
- `jwk/rsa-spec.test.ts` restores Rails' three contexts under each `.create_rsa_key_using_*` describe.
- The ruby-compat tests this un-flattens are re-nested to match. `pnpm parity:test` has no new wrong-describe rows.
