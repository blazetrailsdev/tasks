---
title: "libxml-ruby-error-code-constants"
status: draft
updated: 2026-12-20
rfc: "0321-libxml-ruby"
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

`LibXML::XML::Error::ERROR_CODE_MAP` (`vendor/libxml-ruby/6.0.0/lib/libxml/error.rb:17-25`) is built from the error-code constants `ext/libxml/ruby_xml_error.c:244` onward defines (`OK`, `INTERNAL_ERROR`, … ~700, values from libxml2 `xmlerror.h` `xmlParserErrors`). `packages/libxml-ruby/lib/error.ts` declares only the level and domain constants, so `ERROR_CODE_MAP` is empty and `codeToS()` (`error.rb:98-100`) is always `""`. libxml2's `xmlerror.h` is not vendored.

## Acceptance criteria

- [ ] Vendor libxml2 `xmlerror.h` (or generate the table from it) and declare every error-code constant `ruby_xml_error.c` defines, with its libxml2 value.
- [ ] `ERROR_CODE_MAP` holds them; a test asserts `codeToS()` for a real code (`TAG_NAME_MISMATCH`).
