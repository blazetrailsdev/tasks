---
title: "AbstractController::Base.config is a class_attribute, not ActiveSupport::Configurable"
status: draft
updated: 2026-12-26
rfc: "0291-actionpack"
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

Found by `trails-parity --readiness` on Campfire (trails#11894):
`app/controllers/concerns/inline_script_hashes.rb:37` calls `config.relative_url_root`,
and its tests call `config` on the class. Both resolve to unported methods.

Rails 8.1 (`vendor/rails/v8.1.4.1/actionpack/lib/abstract_controller/base.rb`) no longer
includes `ActiveSupport::Configurable`:

- `:49` `class_attribute :config, instance_predicate: false, default: ActiveSupport::OrderedOptions.new`
- `:67`, in `inherited`: `klass.config = ActiveSupport::InheritableOptions.new(config)`
- `:123` `configure` yields `config`
- `:195-197` `def config; @_config ||= self.class.config.inheritable_copy; end`

`packages/actionpack/lib/abstract-controller/base.ts:293` still has the older shape,
`include(Base, Configurable)`, and declares no `config` of its own.

## Acceptance criteria

- [ ] `AbstractController::Base` declares `config` with the class-attribute port, gives each
      subclass an `InheritableOptions` over its parent's, and has its own instance `config`
      memoized as `inheritableCopy()`.
- [ ] `include(Base, Configurable)` is gone, and `configure` yields `config`.
- [ ] Callers that use `config()` as a method (`abstract-controller/caching.ts`,
      `action-controller/metal/helpers.ts`, `action-controller/base.ts`) follow the new shape.
- [ ] `parity:api` no longer lists `config` or `config=` as missing in `abstract_controller/base.rb`.
