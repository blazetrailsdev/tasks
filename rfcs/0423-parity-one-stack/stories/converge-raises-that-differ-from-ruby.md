---
title: "converge-raises-that-differ-from-ruby"
status: in-progress
updated: 2026-12-28
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11989
claim: "2026-12-28T14:20:17Z"
assignee: "a-ruby-writer-that-only-assigns-is-not-paired"
blocked-by: null
closed-reason: null
---

## Context

RFC 0423 added `pnpm parity:api:raises`: a Ruby body that raises with a message literal its matched
port does not throw, held to `packages/<pkg>/parity/raise-message-mark.json`. The marks were seeded
at 50 (27 by class, 23 by text), per file. Each is a difference in the class or message Rails raises.
Many of the 27 are a bare `new Error` where Ruby's `raise "text"` is a `RuntimeError`. The rows,
as `pnpm parity:api:raises --report` printed them:

```text
activerecord class
  attribute-assignment.ts executeCallstackForMultiparameterAttributes (attribute_assignment.rb execute_callstack_for_multiparameter_attributes): MultiparameterAssignmentErrors " … error(s) on assignment of multiparameter attributes [ … ]"
activerecord text
  connection-adapters.ts resolve (connection_adapters.rb resolve): LoadError "Error loading the ' … ' Active Record adapter. Ensure that the path registered by the adapter gem is correct. … "
activerecord text
  connection-adapters.ts resolve (connection_adapters.rb resolve): LoadError "Error loading the ' … ' Active Record adapter. Missing a gem it depends on? … "
activerecord text
  connection-adapters/pool-manager.ts setPoolConfig (connection_adapters/pool_manager.rb set_pool_config): ArgumentError "The `pool_config` for the : … role and : … shard was `nil`. Please check your configuration. If you want your writing role to be something other than `:writing` set `config.active_record.writing_role` in your application configuration. The same setting should be applied for the `reading_role` if applicable."
activerecord text
  connection-adapters/postgresql/database-statements.ts setConstraints (connection_adapters/postgresql/database_statements.rb set_constraints): ArgumentError "deferred must be :deferred or :immediate"
activerecord text
  core.ts strictLoadingBang (core.rb strict_loading!): ArgumentError "The :mode option must be one of [:all, :n_plus_one_only] but … was provided."
activerecord text
  database-configurations.ts buildDbConfigFromRawConfig (database_configurations.rb build_db_config_from_raw_config): InvalidConfigurationError "'{ … => … }' is not a valid configuration. Expected ' … ' to be a URL string or a Hash."
activerecord text
  database-configurations.ts buildDbConfigFromString (database_configurations.rb build_db_config_from_string): InvalidConfigurationError "'{ … => … }' is not a valid configuration. Expected ' … ' to be a URL string or a Hash."
activerecord text
  encryption/message.ts validatePayloadType (encryption/message.rb validate_payload_type): ForbiddenClass "Only string payloads allowed"
activerecord text
  encryption/read-only-null-encryptor.ts encrypt (encryption/read_only_null_encryptor.rb encrypt): Encryption "This encryptor is read-only"
activerecord text
  inheritance.ts stiClassFor (inheritance.rb sti_class_for): SubclassNotFound "The single-table inheritance mechanism failed to locate the subclass: ' … '. This error is raised because the column ' … ' is reserved for storing the class in case of inheritance. Please rename this column if you didn't intend it to be used for storing the inheritance class or overwrite … .inheritance_column to use another column for that information. If you wish to disable single-table inheritance for … set … .inheritance_column to nil"
activemodel class
  attribute-methods.ts missingAttribute (attribute_methods.rb missing_attribute): MissingAttributeError "missing attribute ' … ' for … "
activemodel text
  validator.ts validateEach (validator.rb validate_each): NotImplementedError "Subclasses must implement a validate_each(record, attribute, value) method"
activesupport class
  module-ext.ts mattrReader (core_ext/module/attribute_accessors.rb mattr_reader): TypeError "module attributes should be defined directly on class, not singleton"
activesupport class
  module-ext.ts mattrWriter (core_ext/module/attribute_accessors.rb mattr_writer): TypeError "module attributes should be defined directly on class, not singleton"
activesupport text
  core-ext/time/calculations.ts change (core_ext/time/calculations.rb change): ArgumentError "Can't change both :nsec and :usec at the same time: … "
activesupport text
  duration.ts build (duration.rb build): TypeError "can't build an … from a … "
activesupport class
  error-reporter.ts unexpected (error_reporter.rb unexpected): UnexpectedError " … : … "
actiondispatch class
  http/permissions-policy.ts resolveSource (http/permissions_policy.rb resolve_source): RuntimeError "Missing context for the dynamic permissions policy source: … "
actiondispatch class
  http/permissions-policy.ts resolveSource (http/permissions_policy.rb resolve_source): RuntimeError "Unexpected permissions policy source: … "
actiondispatch text
  request/session.ts loadForWriteBang (request/session.rb load_for_write!): DisabledSessionError "Your application has sessions disabled. To write to the session you must first configure a session store"
actiondispatch text
  testing/request-encoder.ts constructor (testing/request_encoder.rb initialize): ArgumentError "Can't register a request encoder for unregistered MIME Type: … . See `Mime::Type.register`."
actioncontroller class
  test-case.ts assignParameters (test_case.rb assign_parameters): RuntimeError "Unknown Content-Type: … "
activestorage text
  service/disk-service.ts pathFor (service/disk_service.rb path_for): InvalidKeyError "key has incompatible encoding"
trailties text
  application.ts configFor (application.rb config_for): RuntimeError "Could not load configuration. No such file - … "
trailties class
  engine.ts findRootWithFlag (engine.rb find_root_with_flag): RuntimeError "Could not find root path for … "
trailties text
  generators/base.ts classCollisions (generators/base.rb class_collisions): Error "The name ' … ' is either already used in your application or reserved by Ruby on Rails. Please choose an alternative or use --skip-collision-check or --force to skip this check and run this generator again."
trailties class
  paths.ts expanded (paths.rb expanded): RuntimeError "You need to set a path root"
rack text
  lint.ts checkEnvironment (lint.rb check_environment): LintError "env variable … has value containing non-ASCII characters and has non-ASCII-8BIT encoding … encoding: … "
rack class
  multipart/uploaded-file.ts constructor (multipart/uploaded_file.rb initialize): RuntimeError " … file does not exist"
rack class
  utils.ts constructor (utils.rb initialize): RuntimeError "running context does not respond to #context"
rack-session class
  abstract/id.ts findSession (abstract/id.rb find_session): RuntimeError "#find_session not implemented."
rack-session class
  abstract/id.ts writeSession (abstract/id.rb write_session): RuntimeError "#write_session not implemented."
rack-session class
  abstract/id.ts deleteSession (abstract/id.rb delete_session): RuntimeError "#delete_session not implemented"
redis-client class
  pooled.ts with (pooled.rb with): DeadlineExceededError "Deadline exceeded"
globalid class
  signed-global-id.ts pickVerifier (signed_global_id.rb pick_verifier): ArgumentError "Pass a `verifier:` option with an `ActiveSupport::MessageVerifier` instance, or set a default SignedGlobalID.verifier."
nokogiri text
  xml/sax/parser-context.ts resolveEncoding (xml/sax/parser_context.rb resolve_encoding): ArgumentError "Invalid libxml2 encoding id … "
libxml-ruby class
  attr.ts nodeTypeName (attr.rb node_type_name): UnknownType "Unknown node type: %n"
libxml-ruby class
  document.ts nodeTypeName (document.rb node_type_name): UnknownType "Unknown node type: %n"
racc class
  parser.ts _raccEvalact (parser.rb _racc_evalact): RuntimeError "[Racc Bug] unknown jump code"
racc class
  parser.ts _raccEvalact (parser.rb _racc_evalact): RuntimeError "[Racc Bug] unknown action … "
et-orbi text
  time.ts constructor (time.rb initialize): ArgumentError "Cannot determine timezone from …  …  … Try setting `ENV['TZ'] = 'Continent/City'` in your script (see https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) … "
net-smtp class
  auth-cram-md5.ts digestClass (auth_cram_md5.rb digest_class): RuntimeError "\"openssl\" or \"digest\" library is required"
net-smtp class
  smtp.ts enableTls (smtp.rb enable_tls): RuntimeError "openssl library not installed"
net-smtp class
  smtp.ts enableStarttls (smtp.rb enable_starttls): RuntimeError "openssl library not installed"
net-smtp class
  smtp.ts enableStarttlsAuto (smtp.rb enable_starttls_auto): RuntimeError "openssl library not installed"
vite-trails class
  tag-helpers.ts vitePictureTag (tag_helpers.rb vite_picture_tag): NotImplementedError "`vite_picture_tag` is only available for Rails 7.1 or above."
pagy class
  classes/calendar/calendar.ts localizeWithTrailsI18nGem (classes/calendar/calendar.rb localize_with_rails_i18n_gem): RailsI18nLoadError "Pagy: The gem 'rails-i18n' must be installed if you don't use Rails"
pagy text
  classes/calendar/unit.ts pageAt (classes/calendar/unit.rb page_at): RangeError "in … "
devise-two-factor text
  models/two-factor-backupable.ts invalidateOtpBackupCodeBang (models/two_factor_backupable.rb invalidate_otp_backup_code!): TypeError "`otp_backup_codes` is expected to be an Array, got … . Hint: If your database does not support arrays, does your model correctly `serialize :otp_backup_codes, Array`?"
```

## Acceptance criteria

- Each row raises the class Rails raises, with its message, at the same site, or is one a
  `PERMANENT` receipt already explains (a message naming a Ruby gem or method the port has renamed).
- `pnpm parity:api:raises:tighten` narrows the marks to what is left; no mark rises.
- An existing test that asserts the wrong class or text is corrected against the Ruby source.
