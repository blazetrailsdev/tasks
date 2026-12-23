---
title: "Set and clear the libxml2 error handler as html4_document.c does"
status: draft
updated: 2026-12-23
rfc: "0330-nokogiri"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`HTML4::Document.readIo` and `readMemory` (`packages/nokogiri/lib/html4/document.ts`) set libxml2's error handler with `nokoStructuredErrorFuncSaveAndSet` and put the previous one back with `nokoStructuredErrorFuncRestore`. The C sets it with `xmlSetStructuredErrorFunc(rb_error_list, noko__error_array_pusher)` and then clears it with `xmlSetStructuredErrorFunc(NULL, NULL)`: `vendor/nokogiri/v1.19.7/ext/nokogiri/html4_document.c:49,55` and `:116,120`.

The port cannot call `xmlSetStructuredErrorFunc` with a JS array: the user data is an integer key into `errorLists`, which is private to `packages/nokogiri/lib/xml/syntax-error.ts`.

Converged shape: a wrapper named `xmlSetStructuredErrorFunc` that takes the array and the handler, or nulls, and does that registration. `nokoStructuredErrorFuncSaveAndSet` calls it, as `ext/nokogiri/xml_syntax_error.c:21` does, and `readIo` and `readMemory` call it directly.

## Acceptance criteria

- [ ] `readIo` and `readMemory` set and clear the handler as `html4_document.c` does.
- [ ] Any other port whose C calls `xmlSetStructuredErrorFunc` directly is checked, `xml_document.c:437,445` among them, and converged or found right already.
