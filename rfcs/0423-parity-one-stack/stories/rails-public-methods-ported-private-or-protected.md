---
title: "Make public the Rails-public methods ported private or protected"
status: in-progress
updated: 2026-12-27
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11960
claim: "2026-12-27T17:40:00Z"
assignee: "alias-takes-its-targets-visibility-in-rails-api"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:visibility --report` (trails#11928) prints, as advisory, methods
Rails has public whose port is `private` or `protected`. Most of the 511 rows are
extractor noise (story `visibility-gate-reads-doc-tagged-privates-as-public`).
These 44 remain after dropping rows with no `def` at the cited line, `# :doc:`
privates, singleton methods and bare function names. In each one the Ruby `def`
follows no `private` or `protected` keyword in its class body:

```text
actiondispatch/request/session.ts Session.enabled: public → private (request/session.rb:91 enabled?)
actiondispatch/request/session.ts Session.exists: public → private (request/session.rb:230 exists?)
activerecord/relation/merger.ts HashMerger.other: public → private (relation/merger.rb:25 other)
logstash-event/event.ts Event.cancelled: public → private (event.rb:71 cancelled?)
rack/method-override.ts MethodOverride.methodOverride: public → private (method_override.rb:31 method_override)
rack/show-status.ts ShowStatus.h: public → private (show_status.rb:54 h)
actioncable/channel/base.ts Base.unsubscribed: public → protected (channel/base.rb:219 unsubscribed?)
actiondispatch/journey/path/pattern.ts AnchoredRegexp.visitCAT: public → protected (journey/path/pattern.rb:80 visit_CAT)
actiondispatch/journey/path/pattern.ts AnchoredRegexp.visitGROUP: public → protected (journey/path/pattern.rb:93 visit_GROUP)
actiondispatch/journey/path/pattern.ts AnchoredRegexp.visitLITERAL: public → protected (journey/path/pattern.rb:97 visit_LITERAL)
actiondispatch/journey/path/pattern.ts AnchoredRegexp.visitOR: public → protected (journey/path/pattern.rb:111 visit_OR)
actiondispatch/journey/path/pattern.ts AnchoredRegexp.visitSLASH: public → protected (journey/path/pattern.rb:102 visit_SLASH)
actiondispatch/journey/path/pattern.ts AnchoredRegexp.visitSTAR: public → protected (journey/path/pattern.rb:106 visit_STAR)
actiondispatch/journey/path/pattern.ts AnchoredRegexp.visitSYMBOL: public → protected (journey/path/pattern.rb:84 visit_SYMBOL)
actiondispatch/request/session.ts Session.loaded: public → protected (request/session.rb:236 loaded?)
actionview/helpers/tags/check-box.ts CheckBox.isInputChecked: public → protected (helpers/tags/checkable.rb:7 input_checked?)
actionview/helpers/tags/radio-button.ts RadioButton.isInputChecked: public → protected (helpers/tags/checkable.rb:7 input_checked?)
actionview/renderer/streaming-template-renderer.ts StreamingTemplateRenderer.renderTemplate: public → protected (renderer/streaming_template_renderer.rb:51 render_template)
actionview/template/inline.ts Inline.compile: public → protected (template/inline.rb:16 compile)
actionview/testing/resolvers.ts NullResolver.findTemplates: public → protected (testing/resolvers.rb:38 find_templates)
activestorage/service.ts Service.public: public → protected (service.rb:147 public?)
activesupport/number-helper/number-to-currency-converter.ts NumberToCurrencyConverter.convert: public → protected (number_helper/number_to_currency_converter.rb:10 convert)
activesupport/number-helper/number-to-delimited-converter.ts NumberToDelimitedConverter.convert: public → protected (number_helper/number_to_delimited_converter.rb:10 convert)
activesupport/number-helper/number-to-human-converter.ts NumberToHumanConverter.convert: public → protected (number_helper/number_to_human_converter.rb:15 convert)
activesupport/number-helper/number-to-human-size-converter.ts NumberToHumanSizeConverter.convert: public → protected (number_helper/number_to_human_size_converter.rb:13 convert)
activesupport/number-helper/number-to-percentage-converter.ts NumberToPercentageConverter.convert: public → protected (number_helper/number_to_percentage_converter.rb:10 convert)
activesupport/number-helper/number-to-phone-converter.ts NumberToPhoneConverter.convert: public → protected (number_helper/number_to_phone_converter.rb:9 convert)
activesupport/number-helper/number-to-rounded-converter.ts NumberToRoundedConverter.convert: public → protected (number_helper/number_to_rounded_converter.rb:11 convert)
chat/channels/read-rooms-channel.ts ReadRoomsChannel.subscribed: public → protected (channels/read_rooms_channel.rb:2 subscribed)
chat/channels/room-channel.ts RoomChannel.subscribed: public → protected (channels/room_channel.rb:2 subscribed)
chat/channels/room-messages-channel.ts RoomMessagesChannel.subscribed: public → protected (channels/room_messages_channel.rb:42 subscribed)
chat/channels/unread-rooms-channel.ts UnreadRoomsChannel.subscribed: public → protected (channels/unread_rooms_channel.rb:9 subscribed)
mail/part.ts Part.addRequiredFields: public → protected (part.rb:37 add_required_fields)
mail/part.ts Part.addRequiredMessageFields: public → protected (part.rb:42 add_required_message_fields)
nokogiri/xml/node.ts Node.setNamespace: public → protected (xml/node.rb:515 namespace=)
rack-cors/cors/resources.ts Resources.publicResources: public → protected (cors/resources.rb:35 public_resources?)
rack-session/abstract/id.ts SessionHash.loaded: public → protected (abstract/id.rb:165 loaded?)
rack/show-exceptions.ts ShowExceptions.template: public → protected (show_exceptions.rb:116 template)
rails-html-sanitizer/scrubbers.ts TargetScrubber.isAllowedNode: public → protected (scrubbers.rb:184 allowed_node?)
rails-html-sanitizer/scrubbers.ts TargetScrubber.isScrubAttribute: public → protected (scrubbers.rb:188 scrub_attribute?)
redis-client/redis-client.ts Multi._retryable: public → protected (redis_client.rb:674 _retryable?)
redis/distributed.ts Distributed._bpop: public → protected (distributed.rb:683 _bpop)
redis/distributed.ts Distributed._eval: public → protected (distributed.rb:1791 _eval)
turbo-rails/app/channels/turbo/streams-channel.ts StreamsChannel.subscribed: public → protected (streams_channel.rb:38 subscribed)
```

They were filtered by script and not read one by one. Check each against the Ruby
first. `private :name` after the `def` was not looked for, and a predicate can be
paired with a different member of the same stem: `Base.unsubscribed` is the
`unsubscribed` hook (private in Rails), not `unsubscribed?`
(`vendor/rails/v8.1.4.1/actioncable/lib/action_cable/channel/base.rb:219`).

Clear examples: `NumberToCurrencyConverter#convert` is public at
`vendor/rails/v8.1.4.1/activesupport/lib/active_support/number_helper/number_to_currency_converter.rb:10`,
and so is the `convert` of its six siblings, all `protected` in
`packages/activesupport/lib/number-helper/`.

## Acceptance criteria

- [ ] Each listed method that Ruby has public is public in the port, with no
      `@internal` tag.
- [ ] A row that turns out to pair two different methods is named in the PR body.
- [ ] `pnpm parity:api:visibility` and `pnpm parity:api:extra:gate` pass with no
      mark raised.
