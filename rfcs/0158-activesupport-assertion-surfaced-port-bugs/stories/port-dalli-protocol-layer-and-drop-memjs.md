---
title: "Port dalli's protocol layer and drop memjs"
status: blocked
updated: 2026-12-13
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator decision: the 2026-12-10 ruling quoted in the body kept dalli's protocol layer out of the port, as it did redis-client. Unblock when the operator approves porting Protocol::Meta and the socket layer. Still live on origin/main: packages/dalli/package.json depends on memjs, and unix-socket servers raise NotImplementedError. Needs splitting before claiming (est-loc null)."
closed-reason: null
---

## Context

`@blazetrails/dalli` ports the dalli gem v5.5.0 (`vendor/dalli/v5.5.0/lib/dalli/`)
client surface — `Dalli::Client`, `KeyManager`, `ServersArgNormalizer`,
`Protocol::ValueSerializer` / `ValueCompressor` / `ValueMarshaller`,
`Protocol::TtlSanitizer`, `Compressor`, `Flags` and the error hierarchy in
`lib/dalli.rb` — but, by operator ruling on 2026-12-10, not its protocol layer.
Dalli 5 speaks memcached's meta text protocol over its own sockets
(`lib/dalli/protocol/meta.rb`, `request_formatter.rb`, `response_processor.rb`,
`connection_manager.rb`, `lib/dalli/socket.rb`) and picks a server through
`lib/dalli/ring.rb`'s CRC32 continuum. The port instead hands binary-protocol
frames to npm `memjs`, which owns the sockets, server selection
(`hashCode % servers.length`), retries and failover. Every such site carries a
`CONVERGEABLE port-dalli-protocol-layer-and-drop-memjs` receipt:

- `packages/dalli/lib/ring.ts` — `Ring` wraps a `memjs.Client` instead of
  building a `Protocol::Meta` per server and a CRC32 continuum
  (`ring.rb:40-63`, `server_for_key` `:72-86`).
- `packages/dalli/lib/protocol/base.ts` — `Protocol::Base#request` and the
  op methods (`get`, `set`, `add`, `replace`, `delete`, `incr`/`decr`,
  `touch`, `cas`, `flush`, `stats`, `version`, `read_multi_req`) build memcached
  binary frames and call `memjs.Client#perform` / `Server#write` instead of
  `meta.rb:26-352` over `ConnectionManager`.
- `packages/dalli/lib/key-manager.ts` `wireLength` — no
  `Protocol::Meta::KeyRegularizer.required?` base64 arm
  (`key_manager.rb` `wire_length`), since binary-protocol keys are sent raw.
- `packages/dalli/lib/client.ts` — `quiet`/`multi`, `set_multi`,
  `delete_multi`, `get_multi_cas`, `get_with_metadata`, `fetch_with_lock`,
  `gat`, `with_deadline`, `append`/`prepend` are not ported; they need the
  meta protocol (or pipelined quiet writes memjs does not expose).
- memjs maps a socket failure to a bare `Error` after its own retries; the
  port raises `Dalli::NetworkError` there, never `RetryableNetworkError`, so
  `Client#perform`'s `retry` arm (`client.rb:1182-1205`) never runs.

## Acceptance criteria

- `ring.rb`, `protocol/base.rb`, `protocol/meta.rb`, `request_formatter.rb`,
  `response_processor.rb`, `connection_manager.rb`, `socket.rb`,
  `server_config_parser.rb`, `key_regularizer.rb` ported at their Rails
  paths, over `node:net` / `node:tls`, async per RFC 0234.
- `memjs` removed from `packages/dalli/package.json`; every
  `CONVERGEABLE port-dalli-protocol-layer-and-drop-memjs` receipt gone.
- The client methods listed above ported, and dalli's
  `test/integration/test_*.rb` that need them ported under
  `packages/dalli/test/integration/`.
