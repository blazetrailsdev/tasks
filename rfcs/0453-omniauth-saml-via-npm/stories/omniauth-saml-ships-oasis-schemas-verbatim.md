---
title: "omniauth-saml ships the two OASIS schemas verbatim, as ruby-saml does"
status: done
updated: 2026-12-29
rfc: "0453-omniauth-saml-via-npm"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12021
claim: "2026-12-29T16:02:33Z"
assignee: "omniauth-saml-ships-oasis-schemas-verbatim"
blocked-by: null
closed-reason: null
---

## Context

ruby-saml ships four schemas verbatim, comments included
(`vendor/ruby-saml/v1.18.1/lib/schemas/`), and validates against them in
`vendor/ruby-saml/v1.18.1/lib/onelogin/ruby-saml/saml_message.rb`
(`:25`, `self.schema`). trails#11975 ships them with comments and the white space
between elements removed, as RFC 0453 § 9 specifies to save lines
(`packages/omniauth-saml/scripts/minify-schemas.mjs`,
`packages/omniauth-saml/lib/ruby-saml/schemas/*.xsd`).

The OASIS notice, quoted in `packages/omniauth-saml/NOTICE` through
`scripts/papers/papers.json`, says "this document itself may not be modified in
any way" beyond a few exceptions, and also permits derivative works that assist
in implementing the specification. Whether the minified
`saml-schema-assertion-2.0.xsd` and `saml-schema-protocol-2.0.xsd` are covered
is a licensing question for the operator. Shipping both verbatim, as the gem
does, removes the question and adds about 6 KB. The W3C licence allows modified
copies, so `xmldsig-core-schema.xsd` and `xenc-schema.xsd` may stay minified.

## Acceptance criteria

- `saml-schema-assertion-2.0.xsd` and `saml-schema-protocol-2.0.xsd` in
  `packages/omniauth-saml/lib/ruby-saml/schemas/` are byte-identical to
  ruby-saml's, and a test holds them to it.
- The OASIS schemas in `packages/omniauth-saml/test/fixtures/schemas/`
  (`saml-schema-metadata-2.0.xsd`, `saml-schema-assertion-2.0.xsd`) are verbatim too.
- `minify-schemas.mjs` minifies only W3C schemas.
- The `omniauth-saml` note in `scripts/papers/papers.json` says only the W3C
  schemas were modified, and `pnpm papers` passes.
