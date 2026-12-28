---
title: "msgpack README: name the unwritten out String and the C sources of the read loop"
status: draft
updated: 2026-12-28
rfc: "0327-msgpack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in the last review of trails#11969, which corrected `packages/msgpack/README.md`. Documentation only.

- `packages/msgpack/README.md`, "Where the port differs from the gem", no longer names `Buffer#read` and
  `#read_all`. One difference remains: both accept an `out` String and never write it
  (`packages/msgpack/lib/buffer.ts:182,224`), where the gem fills it
  (`vendor/msgpack/v1.8.0/ext/msgpack/buffer_class.c:430-533`). The ruling is in `packages/msgpack/CLAUDE.md`,
  "A read answers new bytes; the out String is not written".
- The file map in the same README's intro gives `unpacker.ts` as `unpacker.rb` plus `unpacker_class.c`, and
  `buffer.ts` as `buffer_class.c`. `unpacker.ts` also ports the read loop of
  `vendor/msgpack/v1.8.0/ext/msgpack/unpacker.c:438-896`, and `buffer.ts` ports `ext/msgpack/buffer.c`
  (`expand`, `readToStringNonblock`).
- `docs/claude-md-decision-history.md`, "Ruby idioms that do not translate literally: a Ruby Symbol is a JS
  string": one line of the alternatives paragraph is over-long.

## Acceptance criteria

- [ ] The README's list of differences has one line on the unwritten `out` String, and links to the CLAUDE.md section.
- [ ] The README's file map names `unpacker.c` for `unpacker.ts` and `buffer.c` for `buffer.ts`.
- [ ] The alternatives paragraph of the decision history is rewrapped, with no change of wording.
