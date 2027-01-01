---
title: "globalid: SignedGlobalID expires_in takes a Duration and calls from_now"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

globalid takes `expires_in` as an `ActiveSupport::Duration` and calls `from_now` on it
(`vendor/globalid/v1.3.0/lib/global_id/signed_global_id.rb:80-86`):

```ruby
def pick_expiration(options)
  return options[:expires_at] if options.key?(:expires_at)

  if expires_in = options.fetch(:expires_in) { self.class.expires_in }
    expires_in.from_now
  end
end
```

trails types the option and the class accessor as `number | null` seconds and
open-codes the arithmetic (`packages/globalid/lib/signed-global-id.ts:20`, `:70-75`,
`pickExpiration` at `:163-171`). It also reads the module variable `_classExpiresIn`
where Ruby calls `self.class.expires_in`, so a subclass's own value is not consulted.

A caller holding a Duration has to convert it. devise-passwordless passes
`expires_in || resource.class.passwordless_login_within` straight through
(`vendor/devise-passwordless/v1.1.0/lib/devise/passwordless/tokenizers/signed_global_id_tokenizer.rb:9`);
the port adds a `.toI()` Ruby does not have
(`packages/devise-passwordless/lib/passwordless/tokenizers/signed-global-id-tokenizer.ts`, merged in trails#11721).

## Acceptance criteria

- [ ] `SignedGlobalIDOptions.expiresIn` and `SignedGlobalID.expiresIn` accept a `Duration`,
      and `pickExpiration` calls its `fromNow()`, converted only to the instant type `expiresAt` holds.
- [ ] `pickExpiration` reads the default from the receiver's class, as `self.class.expires_in` does.
- [ ] In-repo callers that pass a number of seconds pass a Duration.
- [ ] `SignedGlobalIDTokenizer.encode` in devise-passwordless passes the Duration and drops `.toI()`.
