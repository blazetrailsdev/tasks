---
title: "rotp: port the command line tool"
status: in-progress
updated: 2026-12-24
rfc: "0419-devise-two-factor-gem-port"
cluster: rotp
packages: ["rotp"]
deps: ["rotp-hotp-and-provisioning-uri"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11801
claim: "2026-12-24T15:24:13Z"
assignee: "rotp-cli"
blocked-by: null
---

## Context

RFC § Design 8 and Open question 3. If the operator rules the CLI out, close this
story and record the exclusion in the RFC.

- `vendor/rotp/v6.4.0/lib/rotp/cli.rb` (52 lines), `lib/rotp/arguments.rb` (99),
  `bin/rotp` (7)
- `vendor/rotp/v6.4.0/spec/lib/rotp/arguments_spec.rb` (101 lines, 12 examples) and
  `cli_spec.rb` (68 lines, 7 examples)

`OptionParser` is in `packages/ruby-compat/lib/optparse.ts`. `packages/rackup/bin`
is the precedent for a package with a `bin`.

## Acceptance criteria

- [ ] `rotp --secret <base32>` prints the current code, and `--hmac --counter 42`
      prints the code for that counter.
- [ ] The help text matches the Ruby tool's output byte for byte, colors included.
- [ ] An unknown option prints upstream's warning and does not throw.
- [ ] A missing or invalid secret prints upstream's error.
- [ ] A test runs the installed `bin` in a child process.
- [ ] Importing `@blazetrails/rotp` does not load the CLI.
- [ ] The 19 examples pass under their upstream names.
