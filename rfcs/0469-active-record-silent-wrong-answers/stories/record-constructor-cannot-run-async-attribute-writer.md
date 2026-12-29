---
title: "Record constructor cannot run an async attribute writer (Message.new(content:))"
status: closed
updated: 2026-12-29
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: "2026-12-29T02:15:34Z"
assignee: "connects-to-is-synchronous-and-callable-from-a-class-body"
blocked-by: null
closed-reason: "PERMANENT: a JavaScript constructor cannot await, so new Record({ body }) keeps raising when the attribute's writer is async. A static async Klass.new is ruled out by packages/activerecord/CLAUDE.md, 'A record is built with new Klass only', because it leaves two spellings for one operation. The awaited entry points are create and setAttributes. Operator ruling, 2026-12-29."
---

## Context

trails#10276 made `has_rich_text`'s writer the awaited `set<Name>()` (Rails `"#{name}="`, `vendor/rails/v8.0.2/actiontext/lib/action_text/attribute.rb:66-81`), because assigning a body reaches `ActionText::Content.new`, which canonicalizes through an awaited GlobalID lookup (`content.rb:40-48`), via `Type::Serialized`'s `Mutable#cast`.

Rails builds a record with rich text in its constructor: `Message.new(subject: "x", content: "<h1>hi</h1>")` runs `assign_attributes` → `_assign_attribute` → `public_send("content=", v)` (`vendor/rails/v8.0.2/activemodel/lib/active_model/attribute_assignment.rb`). In trails, `Base`'s constructor cannot await, so an async writer raises a `RuntimeError` from `assertAssignedSynchronously` (`packages/activerecord/lib/base.ts`) telling the caller to `await record.setAttributes(...)` instead.

As a result, every Rails `Model.new(content: ...)` ports as `new Model()` followed by `await model.setAttributes({...})`:

- `packages/actiontext/test/dummy/app/controllers/messages-controller.ts` `create` (Rails `@message = Message.new(message_params)`)
- `packages/actiontext/test/unit/model.test.ts` "html conversion", "plain text conversion", "if disallowing blanks, can still validate presence"
- `packages/actiontext/test/integration/mailer-render.test.ts` "uses default_url_options"
- `packages/actiontext/test/template/form-helper.test.ts` "#rich_textarea helper renders the :value argument into the hidden field"

`packages/activerecord/CLAUDE.md` § "A record is built with `new Klass` only" says a record class with async `initialize` work is an operator decision filed as a story. This is that story.

## Acceptance criteria

- [ ] Operator decision recorded on how a record constructor reaches an async attribute writer (for example `Model.create`-style awaited construction, or a constructor that defers the writer to an awaited step before the record is read).
- [ ] `new Message({ content })` (Rails `Message.new(content:)`) works, and reading `message.content.body` afterwards answers the loaded `Content`.
- [ ] The converted call sites above return to the Rails shape.

## Operator question (2026-12-28)

RFC 0469 asked how a record constructor reaches an async attribute writer. The operator answered with a question, "should we use an async static .new", and not with a ruling. The story was left out of the RFC's PR and stays open until there is one.

What bears on it: `packages/activerecord/CLAUDE.md` § "A record is built with `new Klass` only" rejects a static `Klass.new` (trails#8659), because it leaves two spellings for one operation. § "A create path awaits its block before saving" keeps `new` and `build` raising, and gives `create` and `setAttributes` as the awaited entry points.
