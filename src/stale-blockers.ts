/**
 * stale-blockers: blocked stories whose `blocked-by` names only merged PRs.
 *
 * A worklist, never a status change. A merged blocker is necessary but not
 * sufficient: the reason may also name a live one, or cite a merged PR as
 * evidence, so each story's premise still has to be checked before it is
 * readied. Nothing else rechecks these, and a blocked story is invisible to
 * `ready` and `next-bundle`.
 */
import { spawnSync } from "node:child_process";
import { Story } from "./models/index.js";

export interface NamedPr {
  /** `repo#N`, or `owner/repo#N` outside blazetrailsdev. */
  ref: string;
  owner: string;
  repo: string;
  number: number;
}

export interface StaleBlocker {
  id: string;
  prs: { ref: string; mergedAt: string }[];
}

const OWNER = "blazetrailsdev";
const PR_RE =
  /github\.com\/([\w-]+)\/([\w.-]+)\/(?:pull|issues)\/(\d+)|(?:(?:([\w-]+)\/)?([\w.-]+))?#(\d+)\b/g;

/** Every PR `text` names, once each. A bare `#N` is a trails PR. */
export function namedPrs(text: string): NamedPr[] {
  const found = new Map<string, NamedPr>();
  for (const m of text.matchAll(PR_RE)) {
    const owner = m[1] ?? m[4] ?? OWNER;
    const repo = m[2] ?? m[5] ?? "trails";
    const number = Number(m[3] ?? m[6]);
    const ref = `${owner === OWNER ? "" : `${owner}/`}${repo}#${number}`;
    found.set(ref, { ref, owner, repo, number });
  }
  return [...found.values()];
}

/**
 * When each PR merged, by `ref`, in one GraphQL request. A ref that is open, an
 * issue, or not found is absent. Null when GitHub could not be asked.
 */
export function mergeDates(prs: NamedPr[]): Map<string, string> | null {
  if (prs.length === 0) return new Map();
  const repos = new Map<string, NamedPr[]>();
  for (const p of prs) {
    const key = `${p.owner}/${p.repo}`;
    repos.set(key, [...(repos.get(key) ?? []), p]);
  }
  const fields = [...repos.values()].map((group, i) => {
    const nodes = group.map(
      (p) =>
        `p${p.number}: issueOrPullRequest(number: ${p.number}) { ... on PullRequest { mergedAt } }`,
    );
    const { owner, repo } = group[0];
    return `r${i}: repository(owner: "${owner}", name: "${repo}") { ${nodes.join(" ")} }`;
  });
  const r = spawnSync("gh", ["api", "graphql", "-f", `query=query { ${fields.join(" ")} }`], {
    encoding: "utf8",
    timeout: 30_000,
    maxBuffer: 16 * 1024 * 1024,
  });
  // One unknown ref makes gh exit 1, with every other answer still in `data`.
  let data: Record<string, Record<string, { mergedAt?: string | null } | null> | null> | null;
  try {
    data = JSON.parse(r.stdout).data ?? null;
  } catch {
    return null;
  }
  if (data === null) return null;
  const merged = new Map<string, string>();
  [...repos.values()].forEach((group, i) => {
    for (const p of group) {
      const at = data[`r${i}`]?.[`p${p.number}`]?.mergedAt;
      if (at) merged.set(p.ref, at);
    }
  });
  return merged;
}

/** Null when PR states could not be read. */
export async function staleBlockers(lookup = mergeDates): Promise<StaleBlocker[] | null> {
  const blocked = (await Story.where({ status: "blocked" }).order("id").toArray())
    .map((s) => ({ id: s.id, prs: namedPrs(s.blocked_by ?? "") }))
    .filter((s) => s.prs.length > 0);
  const merged = lookup([
    ...new Map(blocked.flatMap((s) => s.prs.map((p) => [p.ref, p] as const))).values(),
  ]);
  if (merged === null) return null;
  return blocked
    .filter((s) => s.prs.every((p) => merged.has(p.ref)))
    .map((s) => ({
      id: s.id,
      prs: s.prs.map((p) => ({ ref: p.ref, mergedAt: merged.get(p.ref)! })),
    }));
}
