---
title: "devise-passwordless: port lib/devise/monkeypatch.rb (add_module, Mapping#routes, after_magic_link_sent_path_for)"
status: in-progress
updated: 2026-12-22
rfc: "0388-devise-passwordless-gem-port"
cluster: passwordless-core
packages: ["devise-passwordless"]
deps: ["devise-passwordless-package-setup"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11721
claim: "2026-12-22T16:35:25Z"
assignee: "devise-passwordless-f72a"
blocked-by: null
closed-reason: null
---

## Context

`lib/devise/monkeypatch.rb` (83): `Devise::Mapping#routes` (`:4-8`),
`Devise.add_module` with `:insert_at` and hash routes (`:10-61`), and
`Devise::Controllers::Helpers#after_magic_link_sent_path_for` (`:67-83`).
RFC § Design 3 and Open question 1.

## Acceptance criteria

- [ ] The three replacements are installed under the Rails names when the
      package loads, before any `add_module` call; `Devise.addModule` keeps
      `assert_valid_keys`' `ArgumentError` message.
- [ ] `after_magic_link_sent_path_for` reaches every controller that includes
      `Devise::Controllers::Helpers`, including ones loaded before the package.
