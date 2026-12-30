---
title: "scaffold-imports-ruby-stdlib-errors"
status: in-progress
updated: 2026-12-30
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12052
claim: "2026-12-30T01:47:32Z"
assignee: "app-migration-readiness-table-names-apply-app-acronyms"
blocked-by: null
closed-reason: null
---

## Context

`CORE_ERRORS` and `ERRNOS` in `packages/app-parity/lib/scaffold.ts` hold the core errors that
ruby-compat exports (trails#12042). Errors of Ruby's standard library are not in them, though
`packages/ruby-compat/lib/index.ts` exports some: `SocketError` (`socket.ts`), `Net::OpenTimeout`,
`Net::ReadTimeout` and `Net::ProtocolError` with its subclasses (`net/protocol.ts`), and `URI::Error`
with its subclasses.

`class Unreachable < SocketError; end` is therefore scaffolded with `declare const SocketError: any;`
and a "has no known port" TODO. It typechecks, but the constant does not exist at run time, so the
file throws a ReferenceError when it is loaded. This applies to `scaffold` and `gem init`.

## Acceptance criteria

- A class whose superclass is a standard library error that ruby-compat exports imports it, under
  the name the package exports for that Ruby constant. A constant the app defines still wins.
- An error with no port keeps the TODO.
- `packages/app-parity/test/scaffold.test.ts` loads such a file and fails without the change.
