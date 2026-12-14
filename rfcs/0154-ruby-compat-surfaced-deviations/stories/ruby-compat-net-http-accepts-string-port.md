---
title: "Net::HTTP.new accepts a String port, as MRI does"
status: done
updated: 2026-12-14
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11416
claim: "2026-12-13T23:01:13Z"
assignee: "rbfsend-raises-for-undef-method-shadow"
blocked-by: null
closed-reason: null
---

## Context

Ruby's `Net::HTTP.new(address, port = nil, ...)` accepts a String port (`vendor/ruby/v3.3.11/lib/net/http.rb`, `initialize`). Rack's `Request#server_port` returns the raw `SERVER_PORT` header string (rack `lib/rack/request.rb:294`), and rack-proxy hands `backend.port` straight to `Net::HTTP.new` (rack-proxy `lib/rack/proxy.rb:340`).

trails' `Net.HTTP` (`packages/ruby-compat/lib/net/http.ts:115,280`) types the port as `number | bigint`. `packages/rack-proxy/lib/proxy.ts`'s `performRequest` therefore casts `backend.port as number | bigint | null`, and `defaultPort === this.port` (`http.ts:863`) compares strictly, so a String port never equals the default.

## Acceptance criteria

- `Net.HTTP`'s constructor and `port` accept a `string`, as MRI does, and every use of the port (lines 301, 531 and 805, and the default-port comparison) handles the String arm as Ruby does.
- The casts in rack-proxy's `performRequest` are removed.
