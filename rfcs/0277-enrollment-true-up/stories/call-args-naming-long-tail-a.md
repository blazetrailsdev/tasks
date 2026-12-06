---
title: "rack-proxy, rack-cache, actiondispatch, crass, nokogiri and racc spell Rails' argument identifiers and enroll"
status: in-progress
updated: 2026-12-06
rfc: "0277-enrollment-true-up"
cluster: call-args-naming
packages:
  - "actionpack"
  - "html-sanitizer"
  - "nokogiri"
  - "parity"
  - "rack-cache"
  - "rack-proxy"
  - "ruby-compat"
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
unreceipted  actiondispatch  middleware/cookies.ts  update  update  (cookies)
unreceipted  actiondispatch  middleware/cookies.ts  update  update  (stringifyKeys)
unreceipted  actiondispatch  middleware/public-exceptions.ts  render  render_format  (publicSend)
unreceipted  actiondispatch  middleware/show-exceptions.ts  call  render_exception  (dup)
unreceipted  actiondispatch  testing/assertion-response.ts  codeFromName  rack_status_code  (name)
unreceipted  rack-proxy  http-streaming-response.ts  headers  build_header_hash  (toHash)
unreceipted  rack-proxy  proxy.ts  performRequest  prepare_response_headers  (headers)
unreceipted  rack-proxy  proxy.ts  performRequest  new  (host)
unreceipted  rack-proxy  proxy.ts  performRequest  new  (port)
unreceipted  rack-proxy  proxy.ts  prepareResponseHeaders  check_response_length!  (toI)
unreceipted  rack-proxy  proxy.ts  prepareResponseHeaders  normalize_headers  (headers)
unreceipted  rack-proxy  proxy.ts  extractHttpRequestHeaders  build_header_hash  (pairs)
unreceipted  rack-proxy  proxy.ts  normalizeHeaders  build_header_hash  (toH)
unreceipted  rack-proxy  proxy.ts  reconstructHeaderName  titleize  (tr)
unreceipted  rack-cache  context.ts  metastore  resolve_metastore_uri  (options)
unreceipted  rack-cache  context.ts  entitystore  resolve_entitystore_uri  (options)
unreceipted  rack-cache  context.ts  invalidate  invalidate  (request)
unreceipted  rack-cache  context.ts  lookup  lookup  (request)
unreceipted  rack-cache  context.ts  store  store  (request)
unreceipted  nokogiri  css/parser.ts  _reduce35  new  (flatten)
unreceipted  nokogiri  css/parser.ts  _reduce36  new  (flatten)
unreceipted  nokogiri  css/parser.ts  _reduce37  new  (flatten)
unreceipted  nokogiri  css/parser.ts  _reduce38  new  (flatten)
unreceipted  nokogiri  css/xpath-visitor.ts  visitFunction  validate_xpath_function_name  (first)
unreceipted  nokogiri  html5/document-fragment.ts  parse  new  (options)
unreceipted  nokogiri  xml/node.ts  addChild  add_child_node_and_reparent_attrs  (nodeOrTags)
unreceipted  nokogiri  xml/node.ts  replace  replace_node  (nodeOrTags)
unreceipted  nokogiri  xml/node.ts  ancestors  new  (findAll)
unreceipted  racc  parser.ts  _raccEvalact  push  (raccVal)
unreceipted  racc  parser.ts  _raccEvalact  on_error  (raccT)
unreceipted  racc  parser.ts  _raccEvalact  on_error  (raccVal)
unreceipted  racc  parser.ts  _raccEvalact  on_error  (raccVstack)
unreceipted  crass  parser.ts  consumeFunction  create_node  (function)
```

## Acceptance criteria

- Every row listed above is gone from `pnpm parity:api:calls:args` with the package enrolled: each TS identifier is renamed to the Rails one (camelCased), or, only where no rename can close it, carries `@missingRailsName <ruby_identifier> — PERMANENT` on the enclosing declaration.
- Each of these packages is added to `enrollment.callArgsNaming` in `parity.config.ts`. actiondispatch is the last actionpack package missing; actioncontroller and abstractcontroller are already enrolled.
- `pnpm parity:api:calls:args` is green.
