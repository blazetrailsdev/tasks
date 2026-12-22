/**
 * Regression tests for the behaviors that were wrong at least once during the
 * build. Each one here corresponds to a bug that actually shipped into a file
 * or a DB row before being caught — they are not hypotheticals.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Base } from "@blazetrails/activerecord";
import { migrate } from "./migrator.js";
import { Event, Rfc, Story } from "./models/index.js";
import { claim, markTracking, release, close, block, statusSet } from "./verbs.js";
import { VerbExit } from "./db.js";

async function reset(): Promise<void> {
  for (const t of ["events", "stories", "rfcs"]) {
    await Base.connection.execute(`DELETE FROM ${t}`);
  }
  await Rfc.create({ id: "0001-r", status: "active", title: "R" });
  await Story.create({ id: "s1", rfc_id: "0001-r", status: "ready", est_loc: 10 });
  await Story.create({ id: "s2", rfc_id: "0001-r", status: "ready", est_loc: 20 });
}

beforeEach(async () => {
  await Base.establishConnection({ adapter: "node-sqlite", database: ":memory:", pool: 1 });
  await migrate();
  await reset();
});

describe("claim", () => {
  it("wins once and reports the loser as a benign conflict, not an error", async () => {
    await claim(["s1"], "agent-a");
    await expect(claim(["s1"], "agent-b")).rejects.toMatchObject({ code: 2 });
    const s = await Story.findBy({ id: "s1" });
    expect(s!.assignee).toBe("agent-a");
    expect(s!.status).toBe("claimed");
  });

  it("treats re-claiming what we already hold as success", async () => {
    await claim(["s1"], "agent-a");
    await expect(claim(["s1"], "agent-a")).resolves.toBeUndefined();
  });

  it("is all-or-nothing: one taken id refuses the whole batch", async () => {
    await claim(["s2"], "other");
    await expect(claim(["s1", "s2"], "agent-a")).rejects.toBeInstanceOf(VerbExit);
    // s1 must NOT have been claimed — a half-claimed bundle strands stories
    // as `claimed` with nobody behind them, invisible to both `ready` and the
    // merge sweep.
    expect((await Story.findBy({ id: "s1" }))!.status).toBe("ready");
  });

  it("fills a claimed row nobody holds, once", async () => {
    await Story.where({ id: "s1" }).updateAll({ status: "claimed" });
    await claim(["s1"], "agent-a");
    const s = await Story.findBy({ id: "s1" });
    expect(s!.assignee).toBe("agent-a");
    expect(s!.claim_at).not.toBeNull();
    await expect(claim(["s1"], "agent-b")).rejects.toMatchObject({ code: 2 });
  });

  it("records exactly one claim event for one successful claim", async () => {
    await claim(["s1"], "agent-a");
    expect(await Event.where({ story_id: "s1", verb: "claim" }).count()).toBe(1);
  });
});

describe("status values", () => {
  // The enum previously mapped label `inProgress` -> value "in-progress".
  // Rails' enum getter returns the LABEL while raw SQL returns the VALUE, so
  // model-based writers emitted `status: inProgress` into story files while
  // SQL-based readers saw "in-progress". Identity labels remove the gap.
  it("reads back the hyphenated value, not a camelCase label", async () => {
    await markTracking(["s1"], "in-progress", "trails#42");
    const viaModel = (await Story.findBy({ id: "s1" }))!.status;
    const viaSql = (
      await (await Base.leaseConnection()).selectAll("SELECT status FROM stories WHERE id='s1'")
    ).toArray()[0].status;
    expect(viaModel).toBe("in-progress");
    expect(viaSql).toBe("in-progress");
    expect(viaModel).toBe(viaSql);
  });
});

describe("claim timestamps", () => {
  // claim_at was a `datetime` column, and the adapter normalized writes to
  // "YYYY-MM-DD HH:MM:SS" — silently changing the format of the first story
  // claimed through the new CLI. btwhooks parses this text for stale-claim
  // detection and every one of the repo's existing values is ISO-seconds-Z.
  it("stores the exact ISO-seconds-Z text it was given", async () => {
    await claim(["s1"], "agent-a");
    const raw = (
      await (await Base.leaseConnection()).selectAll("SELECT claim_at FROM stories WHERE id='s1'")
    ).toArray()[0].claim_at as string;
    expect(raw).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
  });
});

describe("markTracking", () => {
  it("skips an id already at this exact status+pr rather than failing", async () => {
    await markTracking(["s1"], "done", "trails#7");
    await expect(markTracking(["s1"], "done", "trails#7")).resolves.toBeUndefined();
    expect(await Event.where({ story_id: "s1", verb: "done" }).count()).toBe(1);
  });

  // trails#7 and tasks#7 are different PRs — the collision repo#N exists to end.
  it("does not treat the same number in another repo as already done", async () => {
    await markTracking(["s1"], "done", "trails#7");
    await markTracking(["s1"], "done", "tasks#7");
    expect((await Story.findBy({ id: "s1" }))!.pr).toBe("tasks#7");
    expect(await Event.where({ story_id: "s1", verb: "done" }).count()).toBe(2);
  });

  it("is best-effort per id, unlike claim", async () => {
    await markTracking(["s1"], "done", "trails#7");
    await markTracking(["s1", "s2"], "done", "trails#7");
    expect((await Story.findBy({ id: "s2" }))!.status).toBe("done");
  });

  // Three backlog stories went straight to in-progress (a PR opened without a
  // prior `claim`, the shape the /link skill produces) and sat invalid:
  // validate requires a claim timestamp AND an assignee on in-progress.
  it("self-claims an unclaimed story when marking it in-progress", async () => {
    await markTracking(["s1"], "in-progress", "trails#42");
    const s = await Story.findBy({ id: "s1" });
    expect(s!.claim_at).not.toBeNull();
    expect(s!.assignee).toBe("s1");
  });

  it("does not overwrite a real claim already on the story", async () => {
    await claim(["s1"], "agent-a");
    const before = (await Story.findBy({ id: "s1" }))!.claim_at;
    await markTracking(["s1"], "in-progress", "trails#42");
    const s = await Story.findBy({ id: "s1" });
    expect(s!.assignee).toBe("agent-a");
    expect(s!.claim_at).toBe(before);
  });

  it("re-running in-progress for an already-claimed sibling in a bundle stays a true no-op", async () => {
    await claim(["s1"], "agent-a");
    await markTracking(["s1"], "in-progress", "trails#42");
    const before = await Event.where({ story_id: "s1" }).count();
    await markTracking(["s1"], "in-progress", "trails#42");
    expect(await Event.where({ story_id: "s1" }).count()).toBe(before);
  });

  it("does not self-claim on done — the done-without-PR path stays null/null", async () => {
    await markTracking(["s1"], "done", null);
    const s = await Story.findBy({ id: "s1" });
    expect(s!.claim_at).toBeNull();
    expect(s!.assignee).toBeNull();
  });
});

describe("release", () => {
  it("round-trips a claim back to ready", async () => {
    await claim(["s1"], "agent-a");
    await release(["s1"]);
    const s = await Story.findBy({ id: "s1" });
    expect(s!.status).toBe("ready");
    expect(s!.assignee).toBeNull();
    expect(s!.claim_at).toBeNull();
  });
});

describe("close", () => {
  // btwhooks calls `close <id> --reason <text>` (spawnloop.go) while agents type
  // `close <id> <text>`. The rewrite accepted only the positional form, so the
  // dashboard's close button failed with a bare usage dump and exit 1. Both
  // forms are a contract; this is the second CLI signature the rewrite broke
  // (next-bundle --json was the first), so it gets a test.
  it("accepts a reason either positionally or via --reason", async () => {
    await close("s1", "positional reason");
    expect((await Story.findBy({ id: "s1" }))!.closed_reason).toBe("positional reason");
    await close("s2", "flag reason");
    expect((await Story.findBy({ id: "s2" }))!.closed_reason).toBe("flag reason");
  });

  it("requires a reason — it is the only record of why work was abandoned", async () => {
    await expect(close("s1", "   ")).rejects.toMatchObject({ code: 1 });
  });

  it("carries the reason into the event, so it survives file deletion", async () => {
    await close("s1", "superseded by s2");
    const e = await Event.findBy({ story_id: "s1", verb: "close" });
    expect(String(e!.detail)).toContain("superseded by s2");
  });
});

describe("statusSet clears the fields the old status owned", () => {
  it("drops blocked_by when a story is moved off blocked", async () => {
    await block("s1", "the premise was wrong");
    expect((await Story.findBy({ id: "s1" }))!.blocked_by).toBe("the premise was wrong");

    await statusSet(["s1"], "ready");

    const s = await Story.findBy({ id: "s1" });
    expect(s!.status).toBe("ready");
    // Left behind, `export` wrote it into the markdown frontmatter and every
    // agent that claimed the story read a blocker telling it to stop.
    expect(s!.blocked_by).toBeNull();
  });

  it("keeps blocked_by when the status stays blocked", async () => {
    await block("s1", "waiting on the seam");
    await statusSet(["s1"], "blocked");
    expect((await Story.findBy({ id: "s1" }))!.blocked_by).toBe("waiting on the seam");
  });

  it("drops a stale claim when a story is moved to ready", async () => {
    await claim(["s2"], "someone-else");
    await statusSet(["s2"], "ready");

    const s = await Story.findBy({ id: "s2" });
    expect(s!.assignee).toBeNull();
    expect(s!.claim_at).toBeNull();
  });
});

/**
 * Only `status` cleared the fields the old status owned; `close`, `done` and
 * `release` each left a different half-cleared row behind. Six stories in the
 * backlog carried one of those contradictions — a blocker on shipped work, an
 * abandonment reason on a `done` story — and none were fixable by hand,
 * because these fields are DB-owned.
 */
describe("a status move clears what the old status owned", () => {
  it("drops a blocker when the story is closed", async () => {
    await block("s1", "waiting on upstream");
    await close("s1", "superseded");
    const s = await Story.findBy({ id: "s1" });
    expect(s!.blocked_by).toBeNull();
    expect(s!.closed_reason).toBe("superseded");
  });

  it("drops a blocker when the story ships", async () => {
    await block("s1", "waiting on upstream");
    await markTracking(["s1"], "done", "trails#7");
    const s = await Story.findBy({ id: "s1" });
    expect(s!.blocked_by).toBeNull();
  });

  it("drops an abandonment reason when a closed story is reopened and ships", async () => {
    await close("s1", "not worth doing");
    await markTracking(["s1"], "done", "trails#7");
    const s = await Story.findBy({ id: "s1" });
    expect(s!.closed_reason).toBeNull();
    expect(s!.status).toBe("done");
  });

  it("drops both when a story is released back to the queue", async () => {
    await close("s1", "not worth doing");
    await statusSet(["s1"], "blocked");
    await claim(["s2"], "agent-a");
    await release(["s2"]);
    const s2 = await Story.findBy({ id: "s2" });
    expect(s2!.assignee).toBeNull();
    expect(s2!.claim_at).toBeNull();
    expect(s2!.blocked_by).toBeNull();
    expect(s2!.closed_reason).toBeNull();
  });

  it("keeps the blocker on a story that is actually blocked", async () => {
    await block("s1", "waiting on upstream");
    expect((await Story.findBy({ id: "s1" }))!.blocked_by).toBe("waiting on upstream");
  });

  // Two backlog stories carried `status: ready` with a stale `pr` left over
  // from a prior in-progress stamp — invalid per validate's cross-field
  // check, and only fixable through this path since `pr` is DB-owned.
  it("drops a stale pr when a story moves back to ready", async () => {
    await markTracking(["s1"], "in-progress", "trails#42");
    await statusSet(["s1"], "ready");
    expect((await Story.findBy({ id: "s1" }))!.pr).toBeNull();
  });

  it("drops a stale pr when a story moves to draft", async () => {
    await markTracking(["s1"], "in-progress", "trails#42");
    await statusSet(["s1"], "draft");
    expect((await Story.findBy({ id: "s1" }))!.pr).toBeNull();
  });

  it("keeps pr when the story ships", async () => {
    await markTracking(["s1"], "done", "trails#42");
    expect((await Story.findBy({ id: "s1" }))!.pr).toBe("trails#42");
  });
});

describe("statusSet over several ids", () => {
  it.each(["claimed", "in-progress"] as const)(
    "refuses %s, which validate requires a holder on, naming the verb",
    async (status) => {
      const error = vi.spyOn(console, "error").mockImplementation(() => {});
      try {
        await expect(statusSet(["s1"], status)).rejects.toMatchObject({ code: 1 });
        expect(error.mock.lastCall?.[0]).toContain(
          status === "claimed" ? "tasks claim" : "tasks in-progress",
        );
      } finally {
        error.mockRestore();
      }
      expect((await Story.findBy({ id: "s1" }))!.status).toBe("draft");
    },
  );

  beforeEach(async () => {
    await Story.where({ id: ["s1", "s2"] }).updateAll({ status: "draft" });
  });

  const statuses = async () =>
    (await Story.order("id").toArray()).map((s) => `${s.id}:${s.status}`).join(" ");
  const events = () => Event.where({ verb: "status" }).count();

  it("moves every listed story, with one event each", async () => {
    await statusSet(["s1", "s2"], "ready");
    expect(await statuses()).toBe("s1:ready s2:ready");
    expect(await Event.where({ story_id: "s1", verb: "status" }).count()).toBe(1);
    expect(await Event.where({ story_id: "s2", verb: "status" }).count()).toBe(1);
  });

  it("writes a repeated id once", async () => {
    await statusSet([...new Set(["s1", "s1", "s2"])], "ready");
    expect(await statuses()).toBe("s1:ready s2:ready");
    expect(await events()).toBe(2);
  });

  it("is all-or-nothing: one unknown id refuses the whole batch", async () => {
    await expect(statusSet(["s1", "nope", "s2"], "ready")).rejects.toMatchObject({ code: 1 });
    expect(await statuses()).toBe("s1:draft s2:draft");
    expect(await events()).toBe(0);
  });

  // `status-set s1 s2` with the status forgotten reaches here as ids ["s1"],
  // status "s2" — it must not be written as a status.
  it("refuses a status that is not a real one", async () => {
    await expect(statusSet(["s1"], "s2" as never)).rejects.toMatchObject({ code: 1 });
    await expect(statusSet(["s1", "s2"], "reddy" as never)).rejects.toMatchObject({ code: 1 });
    expect(await statuses()).toBe("s1:draft s2:draft");
    expect(await events()).toBe(0);
  });

  it("--from moves the batch when every story is in that status", async () => {
    await statusSet(["s1", "s2"], "ready", { from: "draft" });
    expect(await statuses()).toBe("s1:ready s2:ready");
  });

  it("--from refuses the whole batch when one story is elsewhere", async () => {
    await markTracking(["s2"], "in-progress", "trails#9");
    await expect(statusSet(["s1", "s2"], "ready", { from: "draft" })).rejects.toMatchObject({
      code: 1,
    });
    expect(await statuses()).toBe("s1:draft s2:in-progress");
    // The guard exists to protect exactly this: the claim and PR survive.
    expect((await Story.findBy({ id: "s2" }))!.pr).toBe("trails#9");
    expect(await events()).toBe(0);
  });

  it("refuses a --from that is not a real status", async () => {
    await expect(statusSet(["s1"], "ready", { from: "drafty" as never })).rejects.toMatchObject({
      code: 1,
    });
    expect(await statuses()).toBe("s1:draft s2:draft");
  });

  it("a single id behaves as before", async () => {
    await statusSet(["s1"], "ready");
    expect(await statuses()).toBe("s1:ready s2:draft");
    expect(await events()).toBe(1);
  });
});

describe("actor", () => {
  const eventActor = async (verb: string) => (await Event.findBy({ verb, story_id: "s1" }))!.actor;

  it("done writes --actor to its event, and null without it", async () => {
    await markTracking(["s1"], "done", null, "merge-sweep");
    expect(await eventActor("done")).toBe("merge-sweep");
    await markTracking(["s2"], "done", null);
    expect((await Event.findBy({ verb: "done", story_id: "s2" }))!.actor).toBeNull();
  });

  it("release writes --actor to its event, and null without it", async () => {
    await claim(["s1"], "agent-a");
    await release(["s1"], "claim-sweep");
    expect(await eventActor("release")).toBe("claim-sweep");
    await claim(["s2"], "agent-a");
    await release(["s2"]);
    expect((await Event.findBy({ verb: "release", story_id: "s2" }))!.actor).toBeNull();
  });
});
