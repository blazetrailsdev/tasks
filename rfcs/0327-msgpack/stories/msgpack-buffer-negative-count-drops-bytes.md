---
title: "msgpack-buffer-negative-count-drops-bytes"
status: draft
updated: 2026-12-31
rfc: "0327-msgpack"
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

`Buffer#skip`, `#skipAll`, `#readAll` and `#read` (`packages/msgpack/lib/buffer.ts:160` on)
use the count as given. The C reads it with `FIX2ULONG`
(`vendor/msgpack/v1.8.0/ext/msgpack/buffer_class.c:399,414,441,487`), so -1 is 2^64-1.
In the port `consumed(-1)` runs `subarray(-1)`: on a buffer holding `abc`, `read(-1)`
answers `null` and leaves `c`, where the gem answers `abc` and leaves the buffer empty.

`packages/cbor/lib/buffer.ts` had the same bug, found in review of trails#12099, and fixes
it with `fix2ulong` at the four methods.

## Acceptance criteria

- On a buffer holding `abc`: `read(-1)` answers `abc` and empties it, `skip(-1)` answers 3 and empties it, `readAll(-1)` and `skipAll(-1)` raise `EOFError` and leave it as it was.
- Over an IO each of the four answers what the compiled gem does.
- The threshold and buffer-size options read a negative value as the C does.
- The tests fail on main.
