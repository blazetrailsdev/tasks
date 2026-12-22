/**
 * Repoint prose that cites a rehomed story by the RFC it used to be under.
 *
 * Only bodies: ingest and export own the frontmatter, and `closed-reason:` and
 * `blocked-by:` are database fields. The shapes rewritten are the ones an RFC
 * number or slug sits right beside the story's id in:
 *
 *   0154-slug/stories/<id>   0154-slug/<id>
 *   `<id>` (RFC 0154)        `<id>`, RFC 0154        `<id>` (`0154-slug`)
 *   0154 `<id>`              RFC 0154 story `<id>`
 *
 * Any other mention of the old RFC near the id is returned as `file:line`,
 * never guessed at. So is one of these shapes when the RFC may belong to
 * another story named beside it, as in "`a` and `b` (RFC 0154)" with only `b`
 * moving.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

export interface Move {
  id: string;
  from: string;
  to: string;
}

/** One space, or one line break inside a paragraph, list item or quote. */
const SP = String.raw`(?:[ \t]+|[ \t]*\n[ \t>]*)`;
/** What joins the items of an inline list. */
const JOIN = String.raw`(?:${SP}?[,/&]${SP}?(?:(?:and|or)${SP})?|${SP}(?:and|or)${SP})`;
/** How far from an id a mention of its old RFC still reads as being about it. */
const NEAR = 80;

const escapeRe = (s: string): string => s.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
const number = (rfc: string): string => rfc.slice(0, 4);

/** Rewrite the safe shapes in `body` for one move. `moves` is the whole batch. */
export function repoint(body: string, move: Move, moves: Move[]): string {
  const { from, to } = move;
  const id = escapeRe(move.id);
  // The slug before the number, which is its prefix.
  const rfc = String.raw`(${escapeRe(from)}|${number(from)})(?![\w-])`;
  const renamed = (cited: string): string => (cited === from ? to : number(to));
  // The items of a list all have to be going the same way as this one, or the
  // RFC beside it is also some other story's.
  const together = (list: string): boolean =>
    [...list.matchAll(/`([^`]+)`/g)].every(([, item]) =>
      moves.some((m) => m.id === item && m.from === from),
    );
  const listBefore = new RegExp(String.raw`(?:\`[^\`\n]+\`${JOIN})+$`);
  const listAfter = new RegExp(String.raw`^(?:${JOIN}\`[^\`\n]+\`)+`);

  return body
    .replace(
      new RegExp(String.raw`(?<![\w-])${escapeRe(from)}/(stories/)?${id}(?![a-z0-9-])`, "g"),
      (_m, stories: string | undefined) => `${to}/${stories ?? ""}${move.id}`,
    )
    .replace(
      new RegExp(
        String.raw`(\`${id}\`(?:${SP}?\((?:RFC${SP})?|,${SP}RFC${SP})\`?)${rfc}(?=\`?(?:[),.;:]|\s|$))` +
          String.raw`(?!\`?${SP}(?:story${SP})?\`)`,
        "g",
      ),
      (m: string, lead: string, cited: string, at: number) =>
        together(listBefore.exec(body.slice(0, at))?.[0] ?? "") ? lead + renamed(cited) : m,
    )
    .replace(
      new RegExp(String.raw`(?<![\w#/.-])${rfc}(\`?${SP}(?:story${SP})?\`${id}\`)`, "g"),
      (m: string, cited: string, tail: string, at: number, whole: string) => {
        // "`a`, RFC 0154 `b`" reads either way.
        const claimed = new RegExp(String.raw`\`,${SP}(?:RFC${SP})?\`?$`).test(whole.slice(0, at));
        const rest = listAfter.exec(whole.slice(at + m.length))?.[0] ?? "";
        return !claimed && together(rest) ? renamed(cited) + tail : m;
      },
    );
}

/** The 0-based line of each mention of `move.id` that still sits by its old RFC. */
export function staleMentions(body: string, move: Move, inOldRfc: boolean): number[] {
  const id = new RegExp(String.raw`(?<![a-z0-9-])${escapeRe(move.id)}(?![a-z0-9-])`, "g");
  const old = new RegExp(String.raw`(?<![\w#-])${number(move.from)}(?!\d)`);
  const lines = new Set<number>();
  for (const m of body.matchAll(id)) {
    const end = m.index + move.id.length;
    // A link relative to the old RFC's directory names no RFC, and is now broken.
    const relative =
      inOldRfc &&
      /\]\((?:\.{0,2}\/)*(?:stories\/)?$/.test(body.slice(0, m.index)) &&
      body.startsWith(".md", end);
    if (relative || old.test(body.slice(Math.max(0, m.index - NEAR), end + NEAR))) {
      lines.add(body.slice(0, m.index).split("\n").length - 1);
    }
  }
  return [...lines];
}

/**
 * Repoint every tracked markdown body under `dir`, after the files have moved.
 * A file in `dirty` holds someone's uncommitted edits, which committing it
 * would sweep up, so its citations are only reported.
 */
export function rewriteCitations(
  dir: string,
  moves: Move[],
  dirty: Set<string>,
): { rewritten: string[]; unsafe: string[] } {
  const grep = spawnSync(
    "git",
    [
      ...["grep", "-lzIF", ...moves.flatMap((m) => ["-e", m.id])],
      ...["--", "*.md", ":!index.md", ":!archive"],
    ],
    { cwd: dir, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  // 1 is "no match".
  if (grep.status !== 0 && grep.status !== 1) {
    throw grep.error ?? new Error(`git grep: ${grep.stderr.trim()}`);
  }
  const rewritten: string[] = [];
  const unsafe: string[] = [];
  for (const file of grep.stdout.split("\0").filter(Boolean)) {
    const text = readFileSync(join(dir, file), "utf8");
    const head = /^---\n[\s\S]*?\n---\n/.exec(text)?.[0] ?? "";
    const before = text.slice(head.length);
    const cited = moves.filter((m) => before.includes(m.id));
    let body = before;
    if (!dirty.has(file)) {
      for (const m of cited) body = repoint(body, m, moves);
      if (body !== before) {
        writeFileSync(join(dir, file), head + body);
        rewritten.push(file);
      }
    }
    const first = head.split("\n").length;
    const lines = cited.flatMap((m) =>
      staleMentions(body, m, file.startsWith(`rfcs/${m.from}/`)).map((l) => l + first),
    );
    unsafe.push(...[...new Set(lines)].sort((a, b) => a - b).map((l) => `${file}:${l}`));
  }
  return { rewritten, unsafe };
}
