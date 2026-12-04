---
title: "mini-magick-shell-stdout-binary"
status: draft
updated: 2026-12-04
rfc: "0274-ruby-compat-differential-fuzzing"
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

`packages/mini-magick/lib/image.ts:240` (`Image#get_pixels`) calls `unpack(output, "C*")` on `Shell#run`'s stdout, but `packages/mini-magick/lib/shell.ts` `execute` decodes stdout as a string. `convert ... rgb:-` writes raw pixel bytes. Ruby reads them as a binary String (`vendor/mini_magick/v5.3.1/lib/mini_magick/shell.rb` `execute_open3`, which uses `Open3.capture3` with `binmode: true`), so `unpack("C*")` sees each byte. The trails port's string decode corrupts every byte ≥0x80. Surfaced on trails#11112.

## Acceptance criteria

- [ ] `Shell#execute` answers stdout as a `Uint8Array` where Ruby reads it binmode, and every caller converges at its site.
- [ ] `get_pixels` answers the right values for a pixel with a channel ≥ 0x80, pinned in a test.
