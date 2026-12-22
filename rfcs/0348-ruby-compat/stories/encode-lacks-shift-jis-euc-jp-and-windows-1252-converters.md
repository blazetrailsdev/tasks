---
title: "encode-lacks-shift-jis-euc-jp-and-windows-1252-converters"
status: draft
updated: 2026-12-22
rfc: "0348-ruby-compat"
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

`encode` (`packages/ruby-compat/lib/string/encode.ts`) converts from UTF-8 only to US-ASCII, ASCII-8BIT, ISO-8859-1, UTF-16, UTF-16BE, UTF-16LE, ISO-2022-JP and Big5. Any other destination raises `Encoding::ConverterNotFoundError`, although `Encoding.find` knows the name and the decode direction works through `TextDecoder`. MRI has these transcoders: `vendor/ruby/v3.3.11/enc/trans/japanese_sjis.trans` (Shift_JIS), `japanese_euc.trans` (EUC-JP), `single_byte.trans` with `windows-1252-tbl.rb` (Windows-1252 and the other single-byte tables).

Checked on ruby 3.3: `"é€".encode("Windows-1252").bytes` is `[233, 128]`, `"あ".encode("Shift_JIS").bytes` is `[130, 160]`, `"あ".encode("EUC-JP").bytes` is `[164, 162]`.

Where it shows: `HTML5.parse("<p>a</p>").toXml({ encoding: "Shift_JIS" })` raises, because the parse5 `nativeWriteTo` (`packages/nokogiri/lib/xml/node/parse5.ts`) and `writeTo` (`packages/nokogiri/lib/html5/node.ts`) encode through this function. Nokogiri serializes to these encodings (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node.rb:1417-1435`, `lib/nokogiri/html5/node.rb:66`). Found in the review of trails#11723.

## Acceptance criteria

- [ ] `encode` from UTF-8 to Shift_JIS, EUC-JP and Windows-1252 answers MRI's bytes, honours `undef` / `fallback` / `replace`, and raises `UndefinedConversionError` with MRI's message for an unmapped character.
- [ ] Characters where the WHATWG `TextDecoder` table and MRI's `.trans` table differ follow MRI, as the ISO-2022-JP and Big5 arms do.
- [ ] A nokogiri test serializes an HTML5 document with `encoding: "Shift_JIS"` through both `toXml` and `toHtml`.
