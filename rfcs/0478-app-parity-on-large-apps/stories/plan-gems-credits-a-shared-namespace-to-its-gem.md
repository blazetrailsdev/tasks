---
title: "plan gems credits a shared namespace to the gem named for it"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: gems
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12186
claim: "2027-01-01T21:59:04Z"
assignee: "aasm-callbacks-are-not-model-macros"
blocked-by: null
closed-reason: null
---

## Context

`plan gems` credits a constant to every unported gem that opens it. `faraday-retry` and
`typhoeus` both reopen `Faraday`, so each `Faraday.new` in an app is a call site of all
three, and of `faraday`. `aws-sigv4` and `aws-partitions` get every `Aws::…` the same way.
The extra sites also move those gems up the order.

`#defining` in `packages/app-parity/lib/gem-order.ts` returns all the owners when every one
is unported. It prefers the gem that is named for the constant only if a covered gem defines
the constant too.

## Acceptance criteria

- [ ] A constant that several unported gems define counts for the gem named for its root, if
      the app has that gem, and its source need not be installed.
- [ ] A deeper constant that only one gem defines, such as `Faraday::Retry::Middleware`,
      still counts for that gem.
- [ ] A constant with no gem named for it still counts for each gem that defines it.
- [ ] A gem left without a site, and needed by a ranked gem, stays in the order.
