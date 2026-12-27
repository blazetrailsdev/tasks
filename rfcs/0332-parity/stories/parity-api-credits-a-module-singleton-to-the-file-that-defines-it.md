---
title: "parity:api credits a module singleton to the file that defines it"
status: in-progress
updated: 2026-12-27
rfc: "0332-parity"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11914
claim: "2026-12-27T01:16:08Z"
assignee: "parity-api-credits-a-module-singleton-to-the-file-that-defines-it"
blocked-by: null
closed-reason: null
---

## Context

`parity:api` credits `Object.defineProperty(Mod, "name", { value: fn })`, the seat of a Ruby `def self.name` on a plain-object module, to the file that declares `Mod`, not to the file that holds the call. When a second Ruby file reopens the module and the port mirrors that file, the method reads as missing there although it is implemented. Two places cause it (trails `3a98caa7c0`):

1. `packages/parity/lib/api-compare/extract-ts-api.ts:2797`, in `extractDefinePropertyDirect`, pushes the method with `file: moduleInfo.file`. Its `line` is taken from the calling file, so the recorded pair names a line of a different file.
2. `packages/parity/lib/api-compare/compare.ts:5309`, `addMethods`, buckets every method under the entity's `file` and ignores the method's own. Fixing only the first place credits nothing.

Reproduction, on invented names:

```ruby
# widget.rb
module Widget
end

# widget_extras.rb
module Widget
  class << self
    def polish_all
    end
  end
end
```

```ts
// widget.ts
export const Widget = {} as { polishAll(): void };

// widget-extras.ts
import { Widget } from "./widget.js";
Object.defineProperty(Widget, "polishAll", { value: (): void => {} });
```

`widget_extras.rb` reports `polish_all → polishAll` as missing.

Found in RFC 0409: it is why one method of the ported gem's testing API reads as missing. A scratch copy of parity 0.1.0-alpha0.19 with both places changed credited that method and moved no other sidekiq row. No other package was measured.

The plural `Object.defineProperties(Mod, { … })` is not read at all. That is shape 2 of `parity-api-credits-generated-members-of-a-plain-object-module`, and it needs the same file attribution once it is.

## Acceptance criteria

- [ ] A method seated by `Object.defineProperty(Mod, "name", { value: fn })` is recorded with the file and line of the call, and is credited to the Ruby file that mirrors it.
- [ ] An extractor test and a compare test cover the reproduction above, and a member with no implementation behind it still reads as missing.
- [ ] No trails package loses a credited method.
