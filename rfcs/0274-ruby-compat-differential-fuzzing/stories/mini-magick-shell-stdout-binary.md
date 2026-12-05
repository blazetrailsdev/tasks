---
title: "mini-magick-shell-stdout-binary"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11149
claim: "2026-12-05T10:14:12Z"
assignee: "compat-fuzz-specs-string-remaining"
blocked-by: null
closed-reason: null
---

## Context

`packages/mini-magick/lib/image.ts:240` (`Image#get_pixels`) calls `unpack(output, "C*")` on `Shell#run`'s stdout, but `packages/mini-magick/lib/shell.ts` `execute` decodes stdout as a string. `convert ... rgb:-` writes raw pixel bytes. Ruby keeps them as bytes (`vendor/mini_magick/v5.3.1/lib/mini_magick/shell.rb:34`, `Open3.capture3`; a String keeps its bytes whatever its encoding tag), so `unpack("C*")` sees each byte. The trails port's string decode corrupts every byte ≥0x80. Surfaced on trails#11112.

## Acceptance criteria

- [ ] `Shell#execute` answers stdout as a `Uint8Array`, and every caller converges at its site.
- [ ] `get_pixels` answers the right values for a pixel with a channel ≥ 0x80, pinned in a test.
