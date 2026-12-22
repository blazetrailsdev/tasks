---
title: "write_to takes an Encoding object; noko_io_write tags bytes with the IO's external encoding"
status: draft
updated: 2026-12-22
rfc: "0330-nokogiri"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Two arms of the write path are not ported in `packages/nokogiri/lib`:

- `Node#write_to` accepts an `Encoding` object and passes its name on: `encoding = encoding.is_a?(Encoding) ? encoding.name : encoding` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node.rb:1513`). `writeTo` in `xml/node.ts` types `encoding` as a string and hands whatever it gets to `nativeWriteTo`. `html5/node.ts` has the arm.
- `noko_io_write` tags the bytes with `io.external_encoding` when the IO answers it, else ASCII-8BIT (`vendor/nokogiri/v1.19.7/ext/nokogiri/nokogiri.c:193-212`). `nokoIoWrite` in `readable.ts` always passes untagged (binary) bytes. ruby-compat's `StringIO` has no `externalEncoding`, so only an IO that defines one sees the difference.

## Acceptance criteria

- [ ] `writeTo`, `serialize` and `toXml` accept an `Encoding` as `encoding`, by name or positionally.
- [ ] `nokoIoWrite` reads `externalEncoding` through `rbObjRespondTo` and tags the bytes with `rbEncAssociate`.
- [ ] Tests cover `toXml({ encoding: Encoding.UTF_8 })` and an IO whose external encoding is ISO-8859-1.
