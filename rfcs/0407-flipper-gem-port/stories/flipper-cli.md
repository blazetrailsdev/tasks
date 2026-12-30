---
title: "flipper: port the flipper command"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-app
packages: ["flipper"]
deps: ["flipper-engine", "ruby-compat-option-parser-order-and-permute"]
deps-rfc: []
est-loc: 430
priority: null
pr: trails#12092
claim: "2026-12-30T21:07:27Z"
assignee: "flipper-chain"
blocked-by: null
closed-reason: null
---

## Context

`enable`, `disable`, `list`, `show`, `export` and `help`. Built on
ruby-compat's `OptionParser` and thor's shell. Upstream uses Bundler's
`UI::Shell` for `info`, `error`, `trace` and `add_color`; trails has no port
of it, so those four calls go to thor's shell. The `cloud` command lands in
`flipper-cloud-migrate`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/cli.rb` (392 lines)
- `exe/flipper` (5 lines)

## Acceptance criteria

- [ ] Every file above ported.
- [ ] The app's `config/environment` is loaded with an awaited import.
