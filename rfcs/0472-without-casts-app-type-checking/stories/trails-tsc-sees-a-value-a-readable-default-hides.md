---
title: "trails-tsc-sees-a-value-a-readable-default-hides"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12176
claim: "2027-01-01T16:51:44Z"
assignee: "a-broadcast-partial-gets-its-record-as-a-typed-local"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's `skipTimeZoneConversionForAttributes`, which `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` reads. A receiver that cannot be read counts as any class with that method. But `usersOfMember` (`packages/activerecord-cli/lib/type-virtualization/module-links.ts:1146`) does this only when every value of the receiver is unread, so one readable value hides an unread one. trails#12150 adds `isReplaced` (`:604`) for a property that a call or a pattern replaces. It sees only the receiver itself, not a value one level down: `membersIn` (`:456`), `itemsIn` (`:388`) and `classesMade` (`:640`) drop the replacing call when another value is readable.

With `S#f` and the static `N.clear` writing the list and `Logs#f` only logging, all in a linked file, each of these changes Post's list and leaves its column `TimeWithZone`. Main before trails#12150 misses them too.

Through something a replaced property holds:

    const o: any = { a: { s: new Logs() } };
    Object.assign(o, { a: { s: new S() } });   // also [o.a] = [{ s: new S() }], and Object.assign(this, o) in a constructor
    o.a.s.f(Post);

    const o: any = { l: [new Logs()] };
    Object.assign(o, { l: [new S()] });
    o.l[0].f(Post);

    const o: any = { c: Logs };
    Object.assign(o, { c: S });
    new o.c().f(Post);

    const o: any = { f(k: any) { log(k); } };
    [o.f] = [N.clear];
    o.f(Post);

Through a default, which is ordinary dependency injection:

    class H { s: any = new Logs(); use(v: any) { this.s = v; } go() { this.s.f(Post); } }
    const h = new H();
    h.use(new S());
    h.go();

    class H { constructor(private s: any = new Logs()) {} go() { this.s.f(Post); } }
    new H(new S()).go();

    function go(s: any = new Logs()) { s.f(Post); }
    go(new S());

    const o = { s: new Logs(), ...opts };
    o.s.f(Post);

Counting every receiver with one unread value is too wide: `new Map([[1, new Logs()]]).get(1)!.f(Post)` must stay exact, and has a case.

## Acceptance criteria

- [ ] Each form above gives `TimeWithZone | Time` for Post and leaves User exact, in `trails-tsc` and the editor plugin, with a case in `transitive-extends-walker.trails.test.ts` that fails without the fix.
- [ ] The same forms with `Logs` in place of `S` and `N.clear`, where every value can be read, leave Post `TimeWithZone`, and no existing case changes.
