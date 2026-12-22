---
title: "OpenID DH association derives the wrong MAC key when the shared secret has a leading zero byte"
status: in-progress
updated: 2026-12-22
rfc: "0399-omniauth-openid-via-npm"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: 2
pr: trails#11724
claim: "2026-12-22T18:24:33Z"
assignee: "openid-assertion-required-signed-fields"
blocked-by: null
closed-reason: null
---

## Context

ruby-openid hashes the Diffie-Hellman shared secret in its shortest form:
`DiffieHellman#xor_secret` (`vendor/ruby-openid/v2.9.2/lib/openid/dh.rb:36-41`)
calls `CryptUtil.num_to_binary` (`cryptutil.rb:75-80`), which adds one zero byte
only when the top bit is set.

npm `openid` 2.0.19 does not. `openid.associate` (`openid.js`, the
`dh.computeSecret(serverPublic, 'binary', 'binary')` line) hashes
`_btwoc(sharedSecret)`, and Node pads `computeSecret` with zeros to the size of
the prime. When the secret has a leading zero byte and the next byte is below
0x80, npm hashes one byte too many, derives the wrong MAC key and saves it. The
sign-in then fails with `Invalid signature`.

By arithmetic that is about 1 association in 512. Measured with Node's crypto on
a 512-bit prime: 4 of 1631 exchanges differed. Not reproduced against a live
provider. `packages/omniauth-openid/test/support/rots.ts` (trails#11698) answers
DH requests with `unsupported-type`, so no test covers this path.

The npm calls are made from `CheckIDRequest#redirectUrl` in
`packages/omniauth-openid/lib/rack/openid.ts`.

## Acceptance criteria

- [ ] An association whose shared secret has a leading zero byte yields the MAC
      key ruby-openid derives, by an upstream npm fix and version bump, or in
      `Rack::OpenID`'s use of npm `openid`.
- [ ] `test/support/rots.ts` answers `DH-SHA1` and `DH-SHA256` associations as
      `DiffieHellmanSHA1ServerSession#answer`
      (`vendor/ruby-openid/v2.9.2/lib/openid/server.rb`) does.
- [ ] A test pins a key pair whose shared secret has a leading zero byte, and
      fails on the current code.
