---
title: 'File.expand_path("~user") and Dir.home(user) read any user''s home directory'
status: draft
updated: 2026-12-22
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`File.expand_path("~user")` reads `user`'s `pw_dir` through `getpwnam`
(`vendor/ruby/v3.3.11/file.c:3628-3643`, `rb_home_dir_of`), for any user the
host knows. trails#11691 ported the arm through `os.userInfo()`
(`OsAdapter#userInfo`, `packages/ruby-compat/lib/os-adapter.ts`), which answers
the login user's entry and no other. So `File.expandPath("~root")` raises
`user root doesn't exist` (`packages/ruby-compat/lib/file.ts`,
`File.expandPath`) unless the process runs as root, where MRI answers `/root`.

`Dir.home(user)` (`vendor/ruby/v3.3.11/dir.c:3504`, `dir_s_home`) reads the
same function and is not ported: `Dir.home`
(`packages/ruby-compat/lib/dir.ts`) takes no argument.

Node has no `getpwnam`, but the entry is readable: `/etc/passwd` on a POSIX
host, through the synchronous fs adapter. A directory-service user (LDAP, macOS
Open Directory) is not in that file.

## Acceptance criteria

- [ ] `File.expandPath("~root")` answers root's home directory on Linux, as
      `ruby` 3.3.11 does, whoever runs the process.
- [ ] The lookup is a by-name `getpwnam` seam on the host adapter, so a host
      without a password database keeps its current arm
      (`file.c:3631`).
- [ ] An unknown user still raises `ArgumentError`
      `user <name> doesn't exist` (`file.c:3638`).
- [ ] `Dir.home(user)` is ported over the same lookup.
