---
title: "@inlinedFrom pairs a module's initialize when its only Ruby includer is a module"
status: in-progress
updated: 2026-12-31
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12108
claim: "2026-12-31T03:09:23Z"
assignee: "parity-inlined-from-pairs-a-module-that-only-a-module-includes"
blocked-by: null
closed-reason: null
---

## Context

`docs/porting/modules.md` § "A module's `initialize` is inlined into the constructor" says the body is written into the constructor of each class that includes the module, tagged `@inlinedFrom`. That fails when the only Ruby includer is itself a module, which includes it from its own `self.included` hook, and the port supplies the includable base class.

Two rules then block each other (line numbers from `@blazetrails/parity` 0.1.0-alpha0.19):

- `inlinedHookCreditedBy` (`packages/parity/lib/api-compare/inlined-bodies.ts`) credits the tag only in a file that mirrors a recorded includer. `includedHookMixins` records the including module, so the tag has to sit in that module's file.
- There, `compare.ts:7342-7372` finds no Ruby class to pair the constructor with, because the includer is a module. It throws and `parity api --calls` stops: ``@inlinedFrom was never compared, no Rails `initialize` paired: <pkg>/stepped-task.ts Base#constructor``.

Without the tag the module's `initialize` reads as missing. With the tag and a guard in a base class of another file, it is also not credited, because the includer set is not empty.

Found in RFC 0409, where it is the last method of 1,051 that a release containing trails#11914 reports missing. Checked with 0.1.0-alpha0.19.

Reproduction, on invented names:

```ruby
# steps.rb
module Steps
  def initialize
    super
    @step = 0
  end
end

# stepped_task.rb
module SteppedTask
  def self.included(base)
    base.include Steps
  end
end
```

```ts
// stepped-task.ts
export const SteppedTask = {
  [included](base: object): void {
    include(base, Steps);
  },
} as unknown as { Base: new () => object };

(SteppedTask as { Base: unknown }).Base = class Base {
  static {
    include(this, SteppedTask);
  }

  declare _step: number;

  /** @inlinedFrom Steps#initialize <source>/<version>/lib/steps.rb:3-6 */
  constructor() {
    this._step = 0;
  }
};
```

## Acceptance criteria

- [ ] The reproduction credits `Steps#initialize`, and `parity api --calls` completes, with a test on invented names.
- [ ] The constructor's body is compared with the module's `initialize`: dropping the `_step` line is reported.
- [ ] A tag that no recorded includer explains still fails as never compared.
- [ ] No trails package loses a credited method.
