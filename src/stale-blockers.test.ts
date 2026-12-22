import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { chmodSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Base } from "@blazetrails/activerecord";
import { migrate } from "./migrator.js";
import { Rfc, Story } from "./models/index.js";
import { mergeDates, namedPrs, staleBlockers } from "./stale-blockers.js";

const refs = (text: string): string[] => namedPrs(text).map((p) => p.ref);
const path = process.env.PATH;

beforeEach(async () => {
  await Base.establishConnection({ adapter: "node-sqlite", database: ":memory:", pool: 1 });
  await migrate();
  for (const t of ["events", "stories", "rfcs"]) await Base.connection.execute(`DELETE FROM ${t}`);
  await Rfc.create({ id: "0001-a", status: "active", title: "A" });
});
afterEach(() => {
  process.env.PATH = path;
});

describe("namedPrs", () => {
  it.each([
    [
      "Depends on PR #6128 (abstract-adapter-pool-is-typed-unknown), still open. Unblock once #6128 merges.",
      ["trails#6128"],
    ],
    ["trailmap half merged in trailmap#78; the rest waits", ["trailmap#78"]],
    ["waits on #6029/#6031 and tasks#73.", ["trails#6029", "trails#6031", "tasks#73"]],
    ["see https://github.com/blazetrailsdev/trails/pull/8016", ["trails#8016"]],
    ["upstream rails/rails#51234", ["rails/rails#51234"]],
    ["#executing and Relation#toSql remain", []],
    ["operator decision", []],
  ])("reads %j", (text, expected) => {
    expect(refs(text)).toEqual(expected);
  });
});

describe("staleBlockers", () => {
  const block = (id: string, blocked_by: string, status = "blocked"): Promise<unknown> =>
    Story.create({ id, rfc_id: "0001-a", status, blocked_by });

  it("reports a story only when every PR it names has merged, changing nothing", async () => {
    await block("one-merged", "Waits for the pool typing in PR #1, then re-check.");
    await block("half-merged", "needs #1 and #2");
    await block("names-none", "operator decision");
    await block("not-blocked", "#1", "draft");
    let calls = 0;
    const rows = await staleBlockers((prs) => {
      calls++;
      expect(prs.map((p) => p.ref).sort()).toEqual(["trails#1", "trails#2"]);
      return new Map([["trails#1", "2026-08-03T00:00:00Z"]]);
    });
    expect(rows).toEqual([
      { id: "one-merged", prs: [{ ref: "trails#1", mergedAt: "2026-08-03T00:00:00Z" }] },
    ]);
    expect(calls).toBe(1);
    expect((await Story.find("one-merged")).status).toBe("blocked");
  });

  it("is null when PR states cannot be read", async () => {
    await block("one-merged", "#1");
    expect(await staleBlockers(() => null)).toBeNull();
  });
});

describe("mergeDates", () => {
  function fakeGh(script: string): string {
    const bin = mkdtempSync(join(tmpdir(), "gh-"));
    writeFileSync(join(bin, "gh"), `#!/bin/sh\necho call >> "${bin}/calls"\n${script}\n`);
    chmodSync(join(bin, "gh"), 0o755);
    process.env.PATH = `${bin}:${path}`;
    return join(bin, "calls");
  }

  it("asks once for every repo, and keeps the answers beside an unknown ref", () => {
    const calls = fakeGh(
      `echo '{"data":{"r0":{"p1":{"mergedAt":"2026-08-03T00:00:00Z"},"p2":{"mergedAt":null},"p3":null},"r1":null}}'\nexit 1`,
    );
    expect(mergeDates(namedPrs("#1 #2 #3 nope#4"))).toEqual(
      new Map([["trails#1", "2026-08-03T00:00:00Z"]]),
    );
    expect(readFileSync(calls, "utf8")).toBe("call\n");
  });

  it("is null offline, and without gh", () => {
    fakeGh(`echo 'error connecting to api.github.com' >&2\nexit 1`);
    expect(mergeDates(namedPrs("#1"))).toBeNull();
    process.env.PATH = mkdtempSync(join(tmpdir(), "no-gh-"));
    expect(mergeDates(namedPrs("#1"))).toBeNull();
  });
});
