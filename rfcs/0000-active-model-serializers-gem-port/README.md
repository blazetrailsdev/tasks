---
rfc: "0000-active-model-serializers-gem-port"
title: "@blazetrails/active-model-serializers: port the active_model_serializers gem"
status: draft
created: 2027-01-01
updated: 2027-01-01
owner: "@deanmarano"
packages:
  - active-model-serializers
  - case-transform
  - jsonapi-renderer
  - activesupport
  - actionpack
  - trails-tsc
  - trailties
  - app-parity
clusters:
  - setup
  - prerequisites
  - core
  - caching
  - json-api
  - controllers
  - tools
  - openapi
  - close
related-rfcs:
  - "0261-typed-json-openapi"
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the assigned number. -->

# RFC — `@blazetrails/active-model-serializers`: port the active_model_serializers gem

## Summary

Port [active_model_serializers](https://github.com/rails-api/active_model_serializers) 0.10.16 (AMS).
An app writes one class per model that lists what goes in its JSON, and `render({ json: post })`
uses it. It supports plain JSON, [JSON:API](https://jsonapi.org) documents, and caching. The two
small gems it depends on, `case_transform` and `jsonapi-renderer`, become packages of their own.

The port is 40 stories, about 18,500 estimated lines, more than half of it upstream's tests. The first useful
result, a controller whose `render json:` uses serializers, takes 15 of them, about 6,300 lines.

**Serializing becomes async**, because in trails an association, a cache read and the current user
are all promises. That is the one large difference from the gem (§ 3).

## Motivation

AMS has 145 million downloads on RubyGems, and large Rails apps still use it: Mastodon's Gemfile asks
for `~> 0.10`. Such an app cannot move to trails without rewriting its whole API
layer. No RFC covers the gem, and trails has no package or vendored source for it.

RFC 0261 left serializer DSLs out of **its** scope, which was typing the JSON trails already
renders. It does not rule out a port. § 7 covers where the two meet.

Measured at the pins in § 1. Lines leave out comments and blanks.

| Gem                      | Lib lines | Test lines | Tests defined | In this RFC         |
| ------------------------ | --------: | ---------: | ------------: | ------------------- |
| active_model_serializers |     2,636 |      9,617 |           546 | all but § Non-goals |
| case_transform           |        61 |        324 |             4 | all                 |
| jsonapi-renderer         |       324 |        758 |            32 | all                 |

**What was run.** All three suites, on ruby 3.3.11: AMS with Rails 8.1.4.1 (617 runs),
`case_transform` (4) and `jsonapi-renderer` (102). Nothing failed. Runs exceed definitions where
lint tests are shared or a loop defines examples. The results in § 4 and § 5 were measured too. Everything else about trails was read at `5dce2b9f6b`. No trial port was
built.

## Design

### 1. Three packages

| Package                                 | Pin                                              |
| --------------------------------------- | ------------------------------------------------ |
| `@blazetrails/active-model-serializers` | `v0.10.16`, commit `6934c8bd31`                  |
| `@blazetrails/case-transform`           | commit `b957f9c933`. No tags; same `lib/` as 0.2 |
| `@blazetrails/jsonapi-renderer`         | `v0.2.2`, commit `9f2ab83965`                    |

AMS uses one class of `jsonapi-renderer`, `IncludeDirective`. The rest of that gem is one story
that nothing else waits for.

### 2. What a serializer looks like

```ts
class PostSerializer extends Serializer<Post> {
  static {
    this.attributes("id", "title", "author_name");
    this.attribute("notes", { if: (serializer) => serializer.scope?.isAdmin() });
    this.belongsTo("author");
    this.hasMany("recent_comments", {}, (serializer) => serializer.object.comments.recent());
  }

  async authorName() {
    return (await this.object.author).name;
  }
}

await this.render({ json: post }); // in a controller
await new SerializableResource(post).serializableHash(); // anywhere else
```

- **Names keep their Ruby spelling**, because they are the keys a client reads. `"author_name"`
  is written as `author_name`, and is read from `authorName` where nothing is called
  `author_name`. Written in camelCase instead, every key with two words would change, and so would
  `include` and `fields` in requests (Open question 1).
- **Options and settings are camelCase**: `eachSerializer`, `keyTransform`, `jsonapiVersion`.
- **Blocks get their object as the first argument**, where Ruby uses `instance_eval`.
- **A condition written as a String** is Ruby source in the gem. Here it can only be method names
  joined by dots, such as `"object.published"`.

### 3. What is async

`serializableHash`, `asJson` and `toJSON`, on serializers, adapters and `SerializableResource`.
So are `attributes()`, `associations()`, and building a collection serializer, which loads the
relation. Defining a serializer stays synchronous, and so does parsing a request.

**Everything an app supplies is awaited**: attribute values, association blocks, link and meta
blocks, `if:` and `unless:` conditions, and the scope. The last two are about safety. An unawaited
promise is truthy, so a condition such as `if: (s) => s.scope` would show a private attribute to a
visitor who is not signed in.

They are awaited one at a time, in order, as Ruby runs them. Serializing posts with their authors
therefore costs one query per post unless the app uses `includes`, as in Rails.

Rails' own `as_json` in trails is both a hash and a promise
(`packages/activemodel/CLAUDE.md`). That shape is not used here (Open question 2).

### 4. Two fixes in trails first

- **A forgotten `await` is sent to the client.** Given a value whose `asJson` is async, trails'
  encoder writes `{"asJson":"asJson"}`. Apps nest serializers in a hash, so this is easy to hit. The
  encoder will raise instead (`json-encoder-raises-on-a-promise`).
- **JSONP.** `render({ json, callback })` answers `/**/cb([object Promise])`
  (`render-json-awaits-to-json`).

### 5. Caching

Ported with upstream's cache keys, options and fragment caching. The store is the app's.

**The digest.** Ruby puts an MD5 of the serializer's file in the key, and finds the file when the
class is defined. JS has no hook for that, so the port reads the file name from the call stack when
the class makes its first macro call. A subclass that only adds methods makes no such call, so the
port hashes that class's own source text (`String(klass)`) instead. Its parent's digest would go
stale when one of its methods changed. In a built app the file is the compiled one, so a build may
change more keys than in Ruby, which costs some cache misses.

**Two wrong answers in the gem**, both reproduced on 0.10.16:

- **`fields` is not in the key.** After one render with `fields: [:title]`, a full render of the
  same record answers only the title, until the entry expires. Both the `attributes` and the
  `json_api` adapter do this. If an app passes the request's `fields` through, any client can
  cause it.
- **`if:` on the scope is not in the key.** After an admin's render, a guest gets the admin-only
  attribute.

The port keeps both, pins them in tests and warns about them in the README (Open question 3).

**Memory that only grows.** `case_transform` remembers every key it has rewritten, for the life of
the process. `jsonapi_parse` gives it the key names of a request body, so a client can fill memory:
20,000 bodies with new names left 20,000 entries. The port caps these caches, which changes no
result (Open question 4).

### 6. Finding a serializer

By name, as in Ruby: inside the calling serializer, in the controller's namespace, in the model's
namespace, then at the top level. `@blazetrails/pundit` finds policies the same way. A model with
no serializer renders as it does today.

### 7. `trails openapi`

**The document describes what the serializer writes**, for responses on all three adapters and for
JSON:API request bodies. RFC 0261's tool documents `render({ json: post })` from the model's type,
which is the wrong shape once a serializer decides the response.

- **How.** A serializer's type does not say what it writes, because its names are strings in a
  `static` block. The tool reads those calls from the source, as it already reads jbuilder
  templates, and asks the compiler for the type behind each name.
- **Which serializer.** From the options on the render, else by name in the order of § 6.
- **Settings**, such as the adapter and the key transform, come from the booted app.
- **When something cannot be known** before running, the tool says so and never guesses. An unknown
  value accepts anything, an unknown list of names makes the response untyped, and both give a
  warning with the file and line.
- **How we know it is right.** Each test also renders the action and checks the real body against the
  schema.

**Prototyped.** About 80 lines over a model and three serializers gave the right schema for
every member: plain, async, conditional, block, `null`able and collection. It showed one trap: the
schema converter gets dates, big integers and async methods wrong unless the compiler resolves
their JSON type first (`openapi-serializer-shapes`). The `json` and JSON:API shapes were not tried.

### 8. Pagination

JSON:API links work with `@blazetrails/kaminari`, which has the methods AMS looks for. They do not
work with `@blazetrails/pagy`, in Ruby or here. trails has no `will_paginate`, so its tests run
against a small stand-in.

### 9. Files that span stories

**Each story compiles, and its tests pass, with only its dependencies merged.** Most upstream test
files use nearly the whole gem, so some of their cases land later than the rest of the file:

| Cases that need                                | Land in                    |
| ---------------------------------------------- | -------------------------- |
| associations                                   | `ams-associations`         |
| real records (`ARModels`)                      | `ams-active-record-models` |
| the JSON:API adapter, no controller            | `ams-json-api-documents`   |
| the JSON:API adapter and the error serializers | `ams-json-api-errors`      |
| the JSON:API adapter, in a controller          | `ams-controller-json-api`  |
| a deprecated name                              | `ams-deprecated-names`     |

Library code follows the same rule. Ruby's `autoload` lets a file name a class that is not written
yet, but a TypeScript import of a missing file does not compile. So a branch that needs a later
story's class is left out, and the later story lists it under "Upstream files".

Each story that leaves something, and each that receives it, says so. Files that test only later
code are listed whole in the later story: adapter lookup in `ams-adapter-lookup-specs`, and
everything that boots an app in `ams-railtie`.

## Non-goals

- **Grape** (`lib/grape/`, 44 lines): trails has no port of Grape, and upstream does not test it.
- **Schema assertions** (`test/schema.rb`, 106 lines, 11 tests): they need the `json_schema` gem
  (Open question 5). Without them the railtie adds only `assertSerializer` to controller tests.
- **Benchmarks, and upstream's shims for old Rails and Ruby versions.**
- **0.8 and 0.9**, which have a different API.

The files above are `PERMANENT` `unportedFiles` rows, where the parity tools see them. If question 5 is
answered no, the schema assertions need a story of their own, and one for the gem.

## Alternatives considered

- **Tell apps to use `@blazetrails/jbuilder`, or `asJson` with options.** Rejected: every endpoint
  would be rewritten, and JSON:API would be by hand.
- **Put `case_transform` and `IncludeDirective` inside the AMS package.** Rejected: they are gems of
  their own, and trails ports a gem as a package.
- **Use an npm JSON:API serializer under the same DSL.** Rejected: the documents, the errors and the
  cache keys would differ from the gem's, and its tests could not run.

## Rollout

1. **Setup:** `ams-vendor-sources`, `case-transform-gem-port`,
   `jsonapi-renderer-include-directive`, `ams-package-setup`, `jsonapi-renderer-documents`
2. **Fixes in trails:** `json-encoder-raises-on-a-promise`, `render-json-awaits-to-json`
3. **Core:** `ams-model-and-lint`, `ams-serializer-lookup`, `ams-attributes`, `ams-collections`,
   `ams-associations`, `ams-reflection-specs`, `ams-json-adapter-options`,
   `ams-rendering-events`, `ams-active-record-models`
4. **Caching:** `ams-caching`, `ams-cache-specs`
5. **JSON:API:** `ams-json-api-documents`, `ams-adapter-lookup-specs`, `ams-json-api-included-specs`,
   `ams-json-api-relationship-specs`, `ams-json-api-transform-specs`, `ams-json-api-errors`,
   `ams-json-api-pagination`, `ams-json-api-deserialization`
6. **Controllers:** `ams-controller-rendering`, `ams-test-serializer-assertions`,
   `ams-controller-scope-and-namespace`, `ams-controller-json-include`, `ams-controller-json-api`,
   `ams-railtie`
7. **Tools:** `ams-generators`, `ams-deprecated-names`
8. **OpenAPI:** `openapi-knows-serializers`, `openapi-serializer-shapes`,
   `openapi-serializer-json-root`, `openapi-json-api-responses`, `openapi-json-api-requests`
9. **Close:** `ams-parity-closeout`

The first useful result named in the Summary is `ams-controller-rendering` and everything it
depends on. It does not need phase 5. An app that installs the package with no setup of its own
needs `ams-railtie` as well: 23 stories, about 10,200 lines, including the JSON:API adapter.

## Verification

- `pnpm parity:api` and `pnpm parity:test` at 100% for the three packages, less the permanent rows
  in § Non-goals. No baseline rows.
- Real records serialize on SQLite, PostgreSQL and MariaDB, with the same number of queries as the
  gem.
- With an async `currentUser` that answers `null`, an attribute shown only to a signed-in user is
  left out.
- `trails openapi` describes each fixture action's real response, and `--client` output type-checks.
- In a generated app, `render({ json: post })` uses the app's serializer with no setup.

Sizes are upstream's lines, one line of TypeScript for one of Ruby, plus an allowance for the tests
and setup each story adds. Only the OpenAPI prototype (§ 7) was
built; no trial port backs the rest.

## Open questions

These are for the operator, and must be answered before the RFC goes `active`.

1. **Should attribute and association names keep their Ruby spelling (§ 2)?** Recommendation: yes,
   so that clients of a moved app see the same JSON. The cost is that `hasMany("recent_comments")`
   in a serializer names an association that the model declares as `recentComments`. The port
   accepts that spelling too, and then writes the key `recentComments`.
2. **Should serializing always answer a promise (§ 3)?** Recommendation: yes. The alternative is the
   hash-and-promise shape of `ActiveModel::Serialization`. It would let a serializer be nested in a
   hash without `await`, but only when everything it reads is already loaded.
3. **Should the port keep the gem's two cache problems (§ 5)?** Recommendation: yes, with tests and
   a README warning, and report them upstream. Adding `fields` to the key would fix the first, but
   the keys would then differ from the gem's. The second has no general fix, since the gem cannot
   tell which conditions read the scope.
4. **May the port cap `case_transform`'s caches (§ 5)?** Recommendation: yes. It is the one place this
   RFC departs from a gem without a JS reason, and it cannot change an answer.
5. **Leave out the schema assertions?** Recommendation: yes. They check a response against a JSON
   Schema file, and upstream needs a separate gem for them, about 1,600 lines plus its tests.
   `ajv` from npm could replace it, but upstream's tests compare that gem's error messages.

## Changelog

- 2027-01-01: initial RFC
