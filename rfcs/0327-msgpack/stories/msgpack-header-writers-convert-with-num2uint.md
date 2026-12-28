---
title: "msgpack: write_array_header, write_map_header and write_bin_header convert with NUM2UINT"
status: draft
updated: 2026-12-28
rfc: "0327-msgpack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Packer#writeArrayHeader`, `#writeMapHeader` and `#writeBinHeader` (`packages/msgpack/lib/packer.ts:273,293,313`)
check only the range of `n`, then run `n >>> 0`. The gem converts the argument with `NUM2UINT`
(`vendor/msgpack/v1.8.0/ext/msgpack/packer_class.c:255,262,269`), which raises for a value that is not an
integer. In the port `NaN`, `null` and a non-numeric String pass the range check and are written as a header of
length 0, so the packed bytes are wrong and nothing is raised. Read from the source, not run.

MRI's conversion is `rb_num2uint` over `rb_num2ulong_internal` (`vendor/ruby/v3.3.11/numeric.c:3165-3200,3259`):

- `nil` raises `TypeError`, "no implicit conversion of nil into Integer".
- A Float out of range, `NaN` included, raises `RangeError`, "float NaN out of range of integer"
  (`FLOAT_OUT_OF_RANGE`, `numeric.c:3120-3124`). A Float in range truncates.
- Any other object goes through `rb_to_int`, so a String raises `TypeError`.

`packages/msgpack/README.md`, "Where the port differs from the gem", documents this as `NUM2UINT`'s
`FloatDomainError` for `NaN`. That class is wrong: `NUM2UINT` raises `RangeError`. Found while closing trails#11969.

Related: `msgpack-packer-write-value-ports-packer-c` ports `packer.c` / `packer.h` and does not cover this
argument conversion, which is in `packer_class.c`.

## Acceptance criteria

- [ ] The three header writers convert `n` as `NUM2UINT` does, through one ruby-compat port of `rb_num2uint` under its MRI name, with the errors above.
- [ ] A trails test pins `NaN`, `null`, a String and a truncating Float, with expected values checked against `ruby` 3.3.11 and the gem, and fails on the unfixed code.
- [ ] The README bullet is deleted.
