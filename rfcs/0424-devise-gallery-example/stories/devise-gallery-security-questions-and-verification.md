---
title: "devise-gallery: security questions, a captcha and paranoid verification"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise-security"]
deps: ["devise-gallery-core-modules", "devise-gallery-security-passwords-and-sessions"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11937
claim: "2026-12-27T13:38:28Z"
assignee: "devise-gallery-security-questions-and-verification"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2. Setting `securityQuestionForUnlock` adds two checks to
`Devise::UnlocksController` for every scope (`packages/devise-security/lib/patches.ts`):
`checkCaptcha` and `checkSecurityQuestion`. Both must pass. `checkCaptcha` fails unless the
app defines `isValidCaptcha` (`controllers/helpers.ts`, `isValidCaptchaIfDefined`), which
Ruby apps get from EasyCaptcha. That gem is not ported.

devise-security ships no screen for choosing a question, so the seeded `Admin` has one set.

## Acceptance criteria

- [ ] The seeds add the security questions, and give the seeded `Admin` one of them with an
      answer. The strict page shows both. "Reset this account" restores them, and clears a
      pending verification code.
- [ ] Asking for an unlock email needs the right answer and the captcha.
- [ ] The captcha is a sum kept in the session. `isValidCaptcha` accepts each one once.
      The page says a real app needs a stronger one.
- [ ] `User` has its own unlocks controller that skips both checks, and its unlock flow is
      unchanged.
- [ ] "Ask me for a code" generates a verification code and shows it, as an admin would
      pass it on. The next page asks for it, and the right code lets the visitor continue.
- [ ] Wrong codes are counted, and the page shows that a new code replaces the old one
      after the configured number of attempts.
- [ ] The code is shown only by a demo action, which is not drawn in production. The page
      says security answers are stored in plain text by the gem.
- [ ] Integration tests cover a wrong answer, a wrong captcha, a right pair, and the code
      flow.
