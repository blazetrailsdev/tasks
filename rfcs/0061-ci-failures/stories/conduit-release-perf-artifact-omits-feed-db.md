---
title: "Conduit's release-perf artifact uploads four copies of the 249 MB feed database"
status: blocked
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator decision: its first acceptance criterion needs the operator to confirm conduit's upload may change, because RFC 0381 (ruling of 2026-12-20) leaves conduit's release job unchanged. Still live on origin/main 13bdaa042d: run 51442022459 (v0.1.0-alpha0.18) uploaded a 373 MB conduit artifact, chat's was 28 MB."
closed-reason: null
---

## Context

The `alloc` (conduit) job in `.github/workflows/release-perf.yml` uploads all of `perf-out`.
Its artifact from run 51335359184 is 373 MB compressed and about 1 GB unpacked. Nearly all of that is
four copies of the run's working database, `<run>/run/feed.db` at 249 MB each, plus a 3 to 4 MB
`feed.db-wal` beside each. The database is a copy of the seed, which the job already caches.
The `record` job downloads the artifact to read only `record.json` and `paired.json`.

trails#11763 trimmed the `chat-alloc` artifact from 324 MB to 31 MB with a step before its
upload. It left conduit alone, because RFC 0381 keeps conduit's release job unchanged
(operator ruling, 2026-12-20). This story changes only what that job uploads, not what it runs,
records or gates; confirm with the operator that the ruling allows it.

## Acceptance criteria

- [x] The operator has confirmed that conduit's upload may change
- [ ] The conduit `alloc` artifact holds the records, reports, profiles and logs without `run/feed.db*`
- [ ] The `record` job still finds conduit's `record.json` and `paired.json`
- [ ] Conduit's measurements, gate and record fields are unchanged

## Ruling (operator, 2027-01-01)

Yes: conduit's upload may leave out `run/feed.db*`. This allows that change despite RFC 0381's ruling of 2026-12-20. What the job runs, records and gates stays as it is here.
