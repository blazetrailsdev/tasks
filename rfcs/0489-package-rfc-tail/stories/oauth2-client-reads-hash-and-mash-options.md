---
title: "OAuth2::Client reads Hash and Mash options and request options"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

Left over from trails#11761, whose reviews fixed the same bug in the token params, the grants, `Authenticator#apply` and `Assertion`. `OAuth2::Client` still reads its own option hashes with plain-object forms, which see no entries in a ruby-compat `Hash` or a hashie `Mash` (both are `Map`s):

- `packages/oauth2/lib/client.ts:144`: the constructor copies `{ ...options }`. Ruby is `opts = options.dup`, then `opts.delete(:site)`, and `{…}.merge(opts)` (`vendor/oauth2/v2.1.0/lib/oauth2/client.rb:50-73`).
- `packages/oauth2/lib/client.ts:422`: `executeRequest` partitions `Object.entries(opts)`. Ruby partitions `opts` itself (`client.rb:450-454`).
- `packages/oauth2/lib/client.ts:258`: `request` reads `raiseErrors` with `Object.hasOwn(reqOpts, …)`. Ruby is `req_opts.fetch(:raise_errors, options[:raise_errors])` (`client.rb:177`). The `redirectCount`, `body` and `sanitizeRedirectOptions` (`client.ts:499`, `client.rb:494-521`) reads of `reqOpts` have the same shape.

Observed at the merged commit, for both `Hash` and `Mash`:

- `new Client("a", "b", hash)` with `site` and `authorizeUrl` gives `client.site === null` and `client.options.authorizeUrl === "oauth/authorize"`.
- `client.request("post", "/p", hash)` with `params`, `body` and `headers` sends no query, no body and no headers.

No error is raised in either case.

## Acceptance criteria

- `new Client(id, secret, options)` reads every option of a `Hash` or `Mash`, and leaves the caller's object unchanged, as `options.dup` does.
- `Client#request` reads every entry of a `Hash` or `Mash` `reqOpts`, on the first request and on each redirect, including the cross-origin sanitizing.
- Each converted read uses the dispatching ruby-compat helper for the Ruby call it mirrors (`merge`, `hashDelete`, `fetch`, `eachPair`).
- Tests in `packages/oauth2/test/client.trails.test.ts` cover both classes and fail on the current code.
