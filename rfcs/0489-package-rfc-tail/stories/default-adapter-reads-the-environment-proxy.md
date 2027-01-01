---
title: "default-adapter-reads-the-environment-proxy"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

`Faraday::Connection#initialize_proxy` falls back to `proxy_from_env(url)` when no `:proxy` is given (faraday 2.15.0, the version in `vendor/oauth2/v2.1.0/Gemfile.lock:143`; `lib/faraday/connection.rb`), and `proxy_for_request` reads it again for each request's own URL. So Ruby's `OAuth2::Client` honours `http_proxy`, `https_proxy` and `no_proxy`.

The trails `Connection` (`packages/oauth2/lib/connection.ts`) reads only `connectionOpts.proxy`. `fetch` does not read the environment unless Node is told to, and `NetHttp#netHttpConnection` passes a null proxy address to `Net::HTTP`, which turns its own environment lookup off. trails#12162 added the `proxy` option and left this out, and says so in `packages/oauth2/README.md`.

ruby-compat has `URI::Generic#findProxy` (`packages/ruby-compat/lib/uri/generic.ts`).

## Acceptance criteria

- With the default adapter and no `proxy` option, a request goes through the proxy `URI#find_proxy` answers for its URL, and `no_proxy` is honoured.
- A `proxy` option still wins over the environment.
- An adapter passed from the connection block receives what it receives now.
- Tested against a local proxy server, and the README's line about `HTTP_PROXY` is updated.
