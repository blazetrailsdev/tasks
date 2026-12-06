---
title: "rqrcode-core, chunky-png, jwt, web-push, fugit and addressable spell Rails' argument identifiers and enroll"
status: in-progress
updated: 2026-12-06
rfc: "0277-enrollment-true-up"
cluster: call-args-naming
packages:
  - "addressable"
  - "chunky-png"
  - "fugit"
  - "jwt"
  - "parity"
  - "rqrcode-core"
  - "web-push"
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11208
claim: "2026-12-06T21:02:13Z"
assignee: "call-args-naming-actionview-helpers-leftovers"
blocked-by: null
closed-reason: null
---

## Context

Found by the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`): with every package in `enrollment.callArgsNaming` (`parity.config.ts`, read by `packages/parity/lib/api-compare/lint-call-args.ts:111`), `pnpm parity:api:calls:args` reports these naming rows (`unreceipted <pkg> <file> <tsMethod> <rubyCall> (<identifier>)`), measured at trails `9265476771`:

```text
unreceipted  fugit  nat.ts  inspect  keys  (opts)
unreceipted  rqrcode-core  qrcode/qr-code.ts  constructor  new  (data)
unreceipted  rqrcode-core  qrcode/qr-code.ts  makeImpl  create_data  (errorCorrectLevel)
unreceipted  rqrcode-core  qrcode/qr-code.ts  makeImpl  create_data  (dataList)
unreceipted  rqrcode-core  qrcode/qr-code.ts  makeImpl  map_data  (dataCache)
unreceipted  rqrcode-core  qrcode/qr-code.ts  createBytes  new  (size)
unreceipted  chunky-png  canvas.ts  fromCanvas  new  (dup)
unreceipted  jwt  jwa/ecdsa.ts  verify  raw_to_asn1  (signature)
unreceipted  jwt  jwa/signing-algorithm.ts  find  fetch  (downcase)
unreceipted  web-push  request.ts  uri  parse  (endpoint)
unreceipted  web-push  request.ts  ttl  fetch  (options)
unreceipted  web-push  request.ts  urgency  fetch  (options)
unreceipted  addressable  uri.ts  normalizedScheme  normalize_component  (downcase)
```

## Acceptance criteria

- Every row listed above is gone from `pnpm parity:api:calls:args` with the package enrolled: each TS identifier is renamed to the Rails one (camelCased), or, only where no rename can close it, carries `@missingRailsName <ruby_identifier> — PERMANENT` on the enclosing declaration.
- Each of these packages is added to `enrollment.callArgsNaming` in `parity.config.ts`.
- `pnpm parity:api:calls:args` is green.
