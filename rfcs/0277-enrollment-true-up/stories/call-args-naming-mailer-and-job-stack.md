---
title: "mail, net-smtp, actionmailer, activejob, solid-* and actiontext spell Rails' argument identifiers and enroll"
status: in-progress
updated: 2026-12-06
rfc: "0277-enrollment-true-up"
cluster: call-args-naming
packages:
  - "actionmailer"
  - "actiontext"
  - "activejob"
  - "mail"
  - "net-smtp"
  - "parity"
  - "solid-cable"
  - "solid-cache"
  - "solid-queue"
deps: []
deps-rfc: []
est-loc: 300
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
unreceipted  activejob  configured-job.ts  performNow  set  (options)
unreceipted  activejob  configured-job.ts  performLater  enqueue  (options)
unreceipted  activejob  core.ts  deserializeArgumentsIfNeeded  deserialize_arguments  (serializedArguments)
unreceipted  activejob  logging.ts  performNow  tag_logger  (name)
unreceipted  activejob  queue-adapters/async-adapter.ts  perform  execute  (jobData)
unreceipted  activejob  queue-name.ts  queueName  queue_name_from_part  (instanceExec)
unreceipted  actionmailer  base.ts  collectResponsesFromTemplates  each_template  (array)
unreceipted  actionmailer  message-delivery.ts  enqueueDelivery  perform_later  (name)
unreceipted  actionmailer  message-delivery.ts  enqueueDelivery  perform_later  (args)
unreceipted  actionmailer  parameterized.ts  enqueueDelivery  perform_later  (name)
unreceipted  actionmailer  parameterized.ts  enqueueDelivery  perform_later  (args)
unreceipted  actionmailer  parameterized.ts  enqueueDelivery  perform_later  (params)
unreceipted  actionmailer  test-helper.ts  assertEmails  assert_equal  (size)
unreceipted  actiontext  attachment.ts  nodeFromAttributes  create_element  (attributes)
unreceipted  actiontext  fragment.ts  fromHtml  fragment_for_html  (strip)
unreceipted  actiontext  app/helpers/action-text/tag-helper.ts  render  stringify_keys  (options)
unreceipted  actiontext  app/helpers/action-text/tag-helper.ts  constructor  new  (objectName)
unreceipted  actiontext  app/helpers/action-text/tag-helper.ts  constructor  humanize  (methodName)
unreceipted  solid-cache  store/entries.ts  entryWriteMulti  track_writes  (count)
unreceipted  solid-queue  async-supervisor.ts  replaceThread  start_process  (delete)
unreceipted  solid-queue  configuration.ts  workers  new  (withDefaults)
unreceipted  solid-queue  configuration.ts  dispatchers  new  (withDefaults)
unreceipted  solid-queue  fork-supervisor.ts  replaceFork  start_process  (delete)
unreceipted  solid-queue  processes/registrable.ts  launchHeartbeat  new  (processHeartbeatInterval)
unreceipted  solid-queue  supervisor.ts  supervise  interruptible_sleep  (second)
unreceipted  solid-queue  supervisor/maintenance.ts  launchMaintenanceTask  new  (processAliveThreshold)
unreceipted  solid-queue  worker.ts  shutdown  wait_for_termination  (shutdownTimeout)
unreceipted  solid-cable  solid-cable.ts  messageRetention  parse_duration  (day)
unreceipted  mail  body.ts  sortPartsBang  set_sort_order  (partSortOrder)
unreceipted  mail  body.ts  sortPartsBang  sort!  (partSortOrder)
unreceipted  mail  elements/address.ts  local  strip  (getLocal)
unreceipted  mail  elements/address.ts  domain  strip_all_comments  (getDomain)
unreceipted  mail  encodings.ts  decodeEncode  b_value_encode  (encoding)
unreceipted  mail  encodings.ts  encodeNonUsascii  b_value_encode  (unquote)
unreceipted  mail  field.ts  field  create_field  (name)
unreceipted  mail  field.ts  field  create_field  (unparsedValue)
unreceipted  mail  field.ts  field  create_field  (charset)
unreceipted  mail  field.ts  fieldOrderId  fetch  (downcase)
unreceipted  mail  fields/content-type-field.ts  sanitize  dquote  (gsub)
unreceipted  mail  mail.ts  randomTag  sprintf  (tvUsec)
unreceipted  mail  mail.ts  randomTag  sprintf  ()
unreceipted  mail  mail.ts  randomTag  sprintf  (rand)
unreceipted  mail  message.ts  setHtmlPart  add_part  (htmlPart)
unreceipted  mail  message.ts  setTextPart  add_part  (textPart)
unreceipted  mail  message.ts  processBodyRaw  new  (bodyRaw)
unreceipted  mail  message.ts  identifyAndSetTransferEncoding  negotiate_best_encoding  (transportEncoding)
unreceipted  mail  message.ts  initWithHash  underscoreize  (k)
unreceipted  mail  multibyte/chars.ts  titleize  chars  (gsub)
unreceipted  mail  multibyte/unicode.ts  load  load  (read)
unreceipted  mail  multibyte/unicode.ts  dirname  dirname  (__FILE__)
unreceipted  mail  network/delivery-methods/logger-delivery.ts  deriveSeverity  const_get  (upcase)
unreceipted  mail  part.ts  parseDeliveryStatusReport  new  (gsub)
unreceipted  mail  utilities.ts  pickEncoding  pick_encoding  (charset)
unreceipted  net-smtp  auth-cram-md5.ts  cramSecret  digest  (secret)
unreceipted  net-smtp  smtp.ts  doStart  tlsconnect  (sslContextTls)
unreceipted  net-smtp  smtp.ts  doStart  tlsconnect  (sslContextStarttls)
unreceipted  net-smtp  smtp.ts  tlsconnect  ssl_socket_connect  (s)
unreceipted  net-smtp  smtp.ts  sendMessage  any_require_smtputf8  (toAddrs)
unreceipted  net-smtp  smtp.ts  sendMessage  rcptto_list  (toAddrs)
unreceipted  net-smtp  smtp.ts  openMessageStream  any_require_smtputf8  (toAddrs)
unreceipted  net-smtp  smtp.ts  openMessageStream  rcptto_list  (toAddrs)
```

## Acceptance criteria

- Every row listed above is gone from `pnpm parity:api:calls:args` with the package enrolled: each TS identifier is renamed to the Rails one (camelCased), or, only where no rename can close it, carries `@missingRailsName <ruby_identifier> — PERMANENT` on the enclosing declaration.
- Each of these packages is added to `enrollment.callArgsNaming` in `parity.config.ts`.
- `pnpm parity:api:calls:args` is green.
