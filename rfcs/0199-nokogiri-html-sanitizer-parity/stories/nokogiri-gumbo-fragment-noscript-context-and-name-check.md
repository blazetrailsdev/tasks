---
title: "nokogiri-gumbo-fragment-noscript-context-and-name-check"
status: in-progress
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 7
pr: trails#11082
claim: "2026-12-04T03:46:26Z"
assignee: "nokogiri-html4-document"
blocked-by: null
closed-reason: null
---

## Context

`noko_gumbo_s_fragment` (`vendor/nokogiri/v1.19.7/ext/nokogiri/gumbo.c`) parses a `"noscript"` string context with the scripting flag from `parse_noscript_content_as_text`, and raises `TypeError` when a context ancestor's `name` is not a String. `Gumbo.fragment` (`packages/nokogiri/lib/gumbo.ts`) does neither: a `noscript` context yields one child where the gem yields two (scripting off) and a `Node` where it yields `Text` (scripting on), and a duck-typed ancestor with an Integer name raises nothing. Blocks `test_parse_noscript_fragment_as_elements`, `_as_text` and `test_fragment_context_ancestor_with_non_string_name_raises_type_error` (`test/html5/test_api.rb:154-169,262-298`).

## Acceptance criteria

- [ ] A `noscript` fragment context honours `parseNoscriptContentAsText` as gumbo does.
- [ ] A non-String ancestor name raises `TypeError`.
- [ ] The three skipped tests run.
