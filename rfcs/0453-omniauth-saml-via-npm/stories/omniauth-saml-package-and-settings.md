---
title: "Create @blazetrails/omniauth-saml, with the settings that map every option or raise"
status: in-progress
updated: 2026-12-28
rfc: "0453-omniauth-saml-via-npm"
cluster: saml-groundwork
packages: ["omniauth-saml"]
deps: []
deps-rfc: []
est-loc: 830
priority: null
pr: trails#11975
claim: "2026-12-28T04:25:17Z"
assignee: "omniauth-saml-package-and-settings"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 1, 3 and 6. `packages/omniauth-openid` is the package to copy: its
`parity.config.ts`, `package.json` (exact npm pin, `mirrors`) and `NOTICE`.
`vendor/sources.ts:2173-2191` (`ruby-openid`) is the entry to copy for a library that is
vendored but not ported.

| Source          | Ref       | Commit                                     | `libPath`      | `testPath` |
| --------------- | --------- | ------------------------------------------ | -------------- | ---------- |
| `omniauth-saml` | `v2.2.5`  | `898288679f9688d2b491361786a2235ec1f706be` | `lib/omniauth` | `spec`     |
| `ruby-saml`     | `v1.18.1` | `8c395b5d75a2c4cd5516a705171b16a80cf19c35` | `lib`          | `test`     |

Vendor from the tag: the published gem leaves out `spec/support`.

The strategy builds settings in one place, `with_settings` (`saml.rb:268-271`), from all of its
options. The Ruby originals are `settings.rb:13-31` (construction), `:33-79` (accessors),
`:172-262` (certificates) and `:277-304` (defaults), in ruby-saml's `lib/onelogin/ruby-saml/`.

RFC § Design 9 covers the schema files.

## Acceptance criteria

- [ ] Both sources are in `vendor/sources.ts` and `vendor/sources.lock.json`. ruby-saml has
      `compareApi` and `compareTests` off, with a reason.
- [ ] `packages/omniauth-saml` exists and `pnpm guards` passes. It pins
      `"@node-saml/node-saml": "5.2.0"` exactly.
- [ ] `parity.config.ts` follows RFC § Design 3. Every ruby-saml file has a `PERMANENT`
      `unportedFiles` row that names what replaces it.
- [ ] `version.rb` and `saml/validation_error.rb` are ported.
- [ ] `lib/ruby-saml/schemas/` holds the four schema files RFC § Design 9 names, one line each, with the
      script that writes them. The script also writes the five-file metadata set into the test fixtures. The built
      package includes the first four, and `NOTICE` credits OASIS, the W3C and ruby-saml.
- [ ] The adapter's `Settings`, `ValidationError` and `SettingError` exist under
      `lib/ruby-saml/`, with `/** @noRailsEquivalent PERMANENT */`.
- [ ] **Every Mapped and Raises row of RFC § Design 6 has a test.** A mapped option reaches node-saml under the
      name given. A row marked **Raises** throws `SettingError` naming the option. The other settings are only
      stored here; the table at the end of § 6 names the story that tests each one.
- [ ] `security.checkSpCertExpiration` (`settings.rb:213-228`): with it on, an expired service provider certificate
      is skipped and the next active one is used, and the gem's "The SP certificate expired." is raised when
      none is left. With it off, an expired one is used.
- [ ] An option name that neither the strategy nor ruby-saml knows is ignored.
- [ ] A signature or digest algorithm outside SHA-1, SHA-256 and SHA-512 raises. node-saml
      would sign with SHA-1 instead without saying so.
- [ ] A given `security` hash replaces the defaults instead of merging into them.
- [ ] The private key is passed to node-saml only for a message type whose `security.…Signed`
      option is on.
