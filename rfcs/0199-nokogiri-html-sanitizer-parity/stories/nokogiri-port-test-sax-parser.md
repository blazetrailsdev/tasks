---
title: "nokogiri-port-test-sax-parser"
status: done
updated: 2026-12-24
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-xml-sax-parser-and-context"]
deps-rfc: []
est-loc: 600
priority: 4
pr: trails#11790
claim: "2026-12-24T04:15:23Z"
assignee: "nokogiri-port-test-sax-parser"
blocked-by: null
closed-reason: null
---

## Context

`vendor/nokogiri/v1.19.7/test/xml/sax/test_parser.rb` → `packages/nokogiri/test/xml/sax/test-parser.test.ts` is 0/59 on `parity:test --package nokogiri`. Needs the API from `nokogiri-xml-sax-parser-and-context`. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

A finished port is commit `cdd0f287af` on the local branch `nokogiri-port-test-sax-parser-wip` (in the
shared trails clone, not pushed): 60/60 on `parity:test` with the assertion ratchet green. It was split
from the PR of `nokogiri-html4-document` for the LOC ceiling, since it is about 920 changed lines alone.
Cherry-pick that one commit onto `main`, run the pre-PR checks and open the PR. It rewrites
`packages/nokogiri/test/support/doc.ts` to `test/helper.rb:446-539`, with members `null` until called.
That commit deletes the 7 trails-only tests now on `main` in `test-parser.test.ts` ("emits start and end document
callbacks" and the 6 after it). Move them to `packages/nokogiri/test/xml/sax/parser.trails.test.ts` instead
(about 100 lines), or name the ported test that covers each one you drop.
The `_xmlReadIO` blocker is gone, so no test is skipped for it.

## Acceptance criteria

- [ ] The 59 tests are ported with nokogiri's names; `parse_io` tests blocked on `_xmlReadIO` are skipped with a reason.
