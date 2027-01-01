---
title: "Report a README link to an example app's folder before it breaks the docs build"
status: draft
updated: 2027-01-01
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A package README that links to an example app's folder by relative path breaks the docs build. TypeDoc copies
what a README links to. For a folder it copies everything, and follows the `node_modules` links in it
in a loop:

```text
[error] ELOOP: too many symbolic links encountered, stat '…/examples/devise-gallery/node_modules/@blazetrails/actionmailer/node_modules/…'
```

It happened in trails#12183, with two links to `../../examples/devise-gallery` in
`packages/devise-passwordless/README.md` and `packages/devise-security/README.md`. Both now use the
full GitHub URL, as an existing README did for `examples/twitter-clone`.

Nothing reports it early. The build (`docs:typedoc`, `packages/website/package.json:20`) runs in the
"Website" and "Build website preview" jobs, which that PR ran only once it was ready for review. The
error names neither the README nor the link. A link to another package's folder, such as `../devise`,
does not fail.

This is build tooling, with no Rails counterpart.

## Acceptance criteria

- [ ] A check that a draft PR runs fails when a `packages/*/README.md` links by relative path to a
      folder under `examples/`. `scripts/guides-typecheck/readmes.ts` already reads every README.
- [ ] It names the README, the line and the link, and says to use the GitHub URL.
- [ ] Links to files, to other packages and to GitHub URLs still pass, and so does every README on main.
- [ ] A test covers a link that fails and one that passes.
