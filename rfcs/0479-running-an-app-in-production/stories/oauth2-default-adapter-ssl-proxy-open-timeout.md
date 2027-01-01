---
title: "oauth2's default adapter honours ssl, proxy and openTimeout"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: connections
packages: ["oauth2"]
deps: ["http-adapter-connect-timeout-misses-an-accepted-connection"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12162
claim: "2027-01-01T13:21:36Z"
assignee: "oauth2-default-adapter-ssl-proxy-open-timeout"
blocked-by: null
closed-reason: null
---

## Context

`OAuth2::Client` passes `connection_opts`, with `:ssl` merged in, to Faraday (`vendor/oauth2/v2.1.0/lib/oauth2/client.rb:55`, `:73`, `:90`), and Faraday's default adapter honours `ssl`, `proxy` and `request.open_timeout`. The trails default adapter is `fetch`, and `packages/oauth2/lib/connection.ts:605-614` raises `NotImplementedError` for all three, so an app behind a proxy or with a private CA must write its own adapter.

RFC 0413, open question 1, records the refusal of `ssl` and `proxy`. `openTimeout` was added to it in trails#11761: it had been mapped to `AbortSignal.timeout`, which bounded the whole request where Ruby bounds only the connect. RFC 0413 § Options says `connection_opts` covers the timeouts.

`fetch` as Node exposes it takes no per-request TLS, proxy or connect-timeout setting. `node:https` takes the TLS options and undici's `Agent` / `ProxyAgent` take all three; no package depends on undici today.

## Acceptance criteria

- With the default adapter, `connectionOpts: { request: { openTimeout } }` bounds only the connect: a connect that exceeds it raises `OAuth2::TimeoutError`, and a slow response on an open connection does not.
- `ssl` options (at least the CA, client certificate and key, and `verify`) reach the TLS handshake, tested against a local HTTPS server.
- `proxy` sends the request through the given proxy, tested against a local proxy server.
- The matching `NotImplementedError` raises in `connection.ts` are deleted, and `packages/oauth2/README.md` and RFC 0413 open question 1 are updated.
- An adapter passed from the connection block keeps receiving the options it receives now.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Read: both raises are still there (`packages/oauth2/lib/connection.ts:606`, `:611`).

The text above offers `node:https` or undici. ruby-compat's `Net::HTTP` (`packages/ruby-compat/lib/net/http.ts`) also has `openTimeout` and a proxy address, and connects through ruby-compat's TLS code. It adds no dependency.

It follows `http-adapter-connect-timeout-misses-an-accepted-connection`: its `openTimeout` comes from the connect path that story fixes.

## Ruling 2026-12-30

The operator chose ruby-compat's `Net::HTTP`, used only when `ssl`, `proxy` or `openTimeout` is set. Otherwise `fetch` stays.
