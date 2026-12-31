---
title: "class-eval-heredoc-text-after-an-interpolation-parses"
status: draft
updated: 2026-12-31
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`codegen_template` in `packages/parity/lib/api-compare/extract-ruby-api.rb` rebuilds the string a `class_eval` loop evaluates. Ripper dedents a `<<~` heredoc's text after an interpolation too, so `ruby2_keywords :#{method} if respond_to?(:ruby2_keywords, true)` comes back as `ruby2_keywords :callif respond_to?(...)`, which does not parse. The generated `def` is then recorded with no parameters, body or calls. It is marked `signatureUnknown`, so the arity gate leaves the pair out.

Met on `vendor/redis-client/v0.32.0/lib/redis_client/decorator.rb:23` and `:58`. The column of the `@tstring_content` token after the interpolation says how many spaces were dropped.

Reading them uncovers 14 block-parameter rows (`call`, `call_once`, `blocking_call`, `close`, `scan`, `hscan`, `sscan`, `zscan`) and 2 parameter-name rows (`call_v` and `call_once_v` name `command` where Ruby has `*args`) on `packages/redis-client/lib/decorator.ts`, whose marks are 0.

## Acceptance criteria

- [ ] A `class_eval` heredoc with text after an interpolation parses, with an extractor test on invented names.
- [ ] `packages/redis-client/lib/decorator.ts` declares what the generated methods take, with no mark raised.
