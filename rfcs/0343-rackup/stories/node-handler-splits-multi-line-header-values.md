---
title: "node-handler-splits-multi-line-header-values"
status: draft
updated: 2027-01-01
rfc: "0343-rackup"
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

`sentHeaders` (`packages/rackup/lib/handler/node.ts:630`) passes a header value holding
`"\n"` to Node's `res.writeHead` (`:371`, `:375`), which throws `ERR_INVALID_CHAR`. The
client then gets a bare 500 with no headers. Puma splits a header value on `"\n"` and
writes each line as a header of its own.

`Flipper::Cloud::Middleware#call!`
(`vendor/flipper/v1.5.1/lib/flipper/cloud/middleware.rb:57-60`) puts `error.message` in
`flipper-cloud-response-error-message`. An `Http::Error` message holds `"\n\n"` when
Cloud sends a `message` or `more_info`, so a webhook that should answer 402 answers 500
on the Node handler. Found while porting `flipper-cloud-entry` (trails#12187).

## Acceptance criteria

- A header value with `"\n"` is sent as one header per line, and the app's status is kept.
- A value without `"\n"`, and a binary value, are sent as they are now.
- A test in `packages/rackup/test/handler/node.test.ts` sends a multi-line value over HTTP
  and fails without the change.
