---
title: "HTML5 fragments: parse and dup per message body"
status: in-progress
updated: 2026-12-23
rfc: "0404-chat-request-path-cost"
cluster: html
packages: [nokogiri, html-sanitizer, actiontext]
deps: []
deps-rfc: []
est-loc: 180
priority: null
pr: trails#11756
claim: "2026-12-23T12:24:47Z"
assignee: "html5-fragment-parse-and-dup-per-message"
blocked-by: null
closed-reason: null
---

## Context

`sanitize` is 4.9% of busy CPU and `HTML5::DocumentFragment`'s constructor 3.6% (`vendor/nokogiri/v1.19.7/lib/nokogiri/html5/document_fragment.rb:146`); a fragment `dup` is 1.2%, half of it copying the document. A message body is parsed again by each Action Text render, sanitize and plain-text step. Rails parses as often, in libgumbo. Here parse5 is 1.8% and trails' own tree wrapping is most of the rest: `append` 0.4%, `watchOpenElements` 0.2%, `Node` 0.2%.

Measured on the first chat profile (RFC 0381, 2026-12-22; trails `fd602ef16f`, c7i.4xlarge, 25 users; shares are of busy web CPU, and two profiles agree within 0.6 points).

## Acceptance criteria

- [ ] Parses per rendered message are counted in trails and in Campfire on the Solid stack, and match
- [ ] A parse5 tree is wrapped lazily, or the reason each node needs its wrapper at parse time is recorded
- [ ] `nokogiri` is under 4% of busy CPU, from 5.4%
- [ ] `scripts/bench/chat/run.sh`'s `PASS=cpu` (or a named micro-benchmark) is quoted before and after
- [ ] Behavior and the Rails citation are unchanged, and any fast path carries its `@perf` receipt
