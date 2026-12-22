import { describe, expect, it } from "vitest";
import { repoint, staleMentions, type Move } from "./citations.js";

const move = (id: string, from = "0154-old-home"): Move => ({ id, from, to: "0348-new-home" });
const s1 = move("story-one");
const one = (text: string, moves = [s1]): string =>
  moves.reduce((t, m) => repoint(t, m, moves), text);

describe("repoint", () => {
  it.each([
    ["rfcs/0154-old-home/stories/story-one.md", "rfcs/0348-new-home/stories/story-one.md"],
    ["see 0154-old-home/story-one.", "see 0348-new-home/story-one."],
    ["`story-one` (RFC 0154) and", "`story-one` (RFC 0348) and"],
    ["`story-one` (0154, done)", "`story-one` (0348, done)"],
    ["`story-one`, RFC 0154.", "`story-one`, RFC 0348."],
    ["0154 `story-one`", "0348 `story-one`"],
    ["0154 story `story-one`", "0348 story `story-one`"],
    ["until RFC 0154 `story-one` lands", "until RFC 0348 `story-one` lands"],
    ["`story-one` (`0154-old-home`)", "`story-one` (`0348-new-home`)"],
    ["- waits on `story-one` (RFC\n  0154)", "- waits on `story-one` (RFC\n  0348)"],
    ["- waits on `story-one`\n  (RFC 0154)", "- waits on `story-one`\n  (RFC 0348)"],
  ])("rewrites %j", (from, to) => {
    expect(one(from)).toBe(to);
    expect(staleMentions(one(from), s1, false)).toEqual([]);
  });

  it.each([
    "`story-two` (RFC 0154)",
    "`story-one-more` (RFC 0154)",
    "0154-old-home/stories/story-one-more.md",
    "0154 `another-story-one`",
    "`story-one` (RFC 0200)",
    "`story-one` (trails#0154)",
  ])("leaves %j, a citation of something else", (text) => {
    expect(one(text)).toBe(text);
    expect(staleMentions(text, s1, false)).toEqual([]);
  });

  it.each([
    "`story-two` and `story-one` (RFC 0154)",
    "0154 `story-one`, `story-two`",
    "`story-one`, RFC 0154 `story-two`",
    "`story-two`, RFC 0154 `story-one`",
    "RFC 0154's `story-one`",
    "`story-one` came out of RFC 0154",
  ])("leaves and reports %j, which it cannot attribute", (text) => {
    expect(one(text)).toBe(text);
    expect(staleMentions(`x\n${text}`, s1, false)).toEqual([1]);
  });

  it("rewrites a list whose stories all move together", () => {
    const both = [s1, move("story-two")];
    expect(one("`story-two` and `story-one` (RFC 0154)", both)).toBe(
      "`story-two` and `story-one` (RFC 0348)",
    );
    expect(one("0154 `story-one`, `story-two`", both)).toBe("0348 `story-one`, `story-two`");
  });

  it("reports a relative link only from inside the old RFC", () => {
    const text = "[one](stories/story-one.md)";
    expect(staleMentions(text, s1, true)).toEqual([0]);
    expect(staleMentions(text, s1, false)).toEqual([]);
  });
});
