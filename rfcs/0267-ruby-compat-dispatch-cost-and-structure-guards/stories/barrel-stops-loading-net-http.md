---
title: "The ruby-compat barrel stops loading Net::HTTP; callers require net/http"
status: in-progress
updated: 2026-12-03
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11048
claim: "2026-12-03T14:11:45Z"
assignee: "barrel-stops-loading-net-http"
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/index.ts:593` is a bare `import "./net/http.js"`, so
every consumer of the ruby-compat root loads Net::HTTP (about 900 lines plus
`http/*`), the browser runtime included. The import exists for its side effect:
`lib/net/http.ts:874` seats `Net.HTTP = HTTP` on the `Net` namespace that
`lib/net/protocol.ts:425` seats on `TopLevel`.

Callers lean on that side effect today:

- `packages/actionmailbox/lib/relayer.ts:4` imports `Net` from
  `@blazetrails/ruby-compat/net/protocol` and calls `new Net.HTTP(...)`
  (`:93`), `Net.HTTPSuccess` (`:58`) and `Net.HTTPUnauthorized` (`:60`), which
  exist only because something else loaded `net/http.js`;
- `packages/rack-proxy/lib/proxy.ts:28` and
  `packages/rack-proxy/lib/http-streaming-response.ts:13` reach `Net` through
  the bare `@blazetrails/ruby-compat` root;
- `packages/mini-magick/lib/image.ts:30` takes `type HTTP` from the root (type
  only, erased).

In Ruby, `Net::HTTP` exists only after `require "net/http"`; the barrel import
is the JS spelling of requiring it everywhere.

## Acceptance criteria

- [ ] `lib/index.ts` no longer imports `./net/http.js`
- [ ] Every runtime reader of `Net.HTTP*` imports
      `@blazetrails/ruby-compat/net/http` (the `require "net/http"` its Rails
      or gem file makes): actionmailbox's relayer and rack-proxy's two files at
      least; `grep -rn "Net\.HTTP" packages/*/lib` finds no file that does not
      import `net/http` directly or through a module that does
- [ ] A built-`dist` plain-node import of `relayer.js` and `proxy.js` as entry
      modules still resolves `Net.HTTP` (a vitest run enters through the barrel
      and would mask the miss)
- [ ] The browser-runtime bundle no longer contains `net/http`

## Verification

`node -e 'await import("./packages/actionmailbox/dist/relayer.js")'` style
entry imports for each converted file, and a grep of the built browser-runtime
bundle for `HTTPResponse`.
