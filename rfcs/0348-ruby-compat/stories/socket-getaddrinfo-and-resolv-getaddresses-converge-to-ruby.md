---
title: "Socket.getaddrinfo and Resolv.getaddresses converge to Ruby 3.3.11"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: convergence of an unmerged extraction"
---

## Context

trails#10888 (Campfire port, surfguard) adds `Socket.getaddrinfo` (`packages/ruby-compat/lib/socket.ts`) and `Resolv.getaddresses` (`packages/ruby-compat/lib/resolv.ts`). Review of trails#11140 removed both from that extraction and left them in #10888, because they diverge from Ruby 3.3.11. Each case below was checked with `ruby -rsocket`.

`Socket.getaddrinfo` (`vendor/ruby/v3.3.11/ext/socket/socket.c:1213`, through glibc getaddrinfo):

- socktype 0/nil: Ruby returns three tuples (STREAM/6, DGRAM/17, RAW/0). The port returns one tuple with socktype 0 and protocol 0.
- `:DGRAM`: Ruby gives protocol 17; the port gives 0.
- service `"http"`: Ruby gives port 80 (getservbyname); the port gives `Number("http")`, which is NaN.
- `"0x"`: Ruby raises "getaddrinfo: Name or service not known"; the port's `inetAtonExact` accepts it as 0.
- A v4 host with AF_INET6: Ruby raises "getaddrinfo: Address family for hostname not supported"; the port raises the generic message.
- Its module-private helpers `inetAtonExact` and `inetPton6` raise ruby-compat's internal extra-surface mark from 813 to 815. Fold them into the method instead.

`Resolv.getaddresses` (`vendor/ruby/v3.3.11/lib/resolv.rb:52-54`): `Config#resolv` (`resolv.rb:1135-1155`) rescues `ResolvTimeout` per nameserver and rescues `ResolvError` (and `OtherResolvError`) as a whole. It re-raises only under `@raise_timeout_errors`, which defaults to false. So `getaddresses` answers `[]` on a timeout or a server failure. The port raises `ResolvTimeout` for ETIMEOUT/EAI_AGAIN and `ResolvError` otherwise.

## Acceptance criteria

- `Socket.getaddrinfo` matches Ruby for each case above, or raises `NotImplementedError` outside the arms it supports.
- `Resolv.getaddresses` answers `[]` where Ruby's `Config#resolv` rescues.
- The ruby-compat extra-surface internal mark stays at 813.
- Each case above has a trails test.
