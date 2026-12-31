import { fetchClaimRoster } from "./github-issues";
import type { HelpRequest } from "./types";

type Claims = NonNullable<HelpRequest["claims"]>;
type Row = Claims & { open: boolean; count: number; through: number };

// A comment can be visible before Actions processes it. Hide availability until
// the counts agree. On detail pages also verify each holder against the thread.
export function readClaims(value: unknown, request: HelpRequest, detail: boolean, now = Date.now()): Claims | undefined {
  const row = value as Row | undefined;
  if (!row || row.open !== true || request.source !== "github" || request.status !== "open"
    || request.commentsIncomplete || row.count !== request.commentCount
    || !Number.isSafeInteger(row.through) || row.through < 0
    || ![1, 2, 3].includes(row.limit) || !Array.isArray(row.holders) || row.holders.length > 3) return;
  const thread = detail ? new Map(request.comments.map(c => [c.id, c.author])) : undefined;
  if (thread && request.comments.some(c => c.id > row.through)) return;
  const holders: Claims["holders"] = [];
  const seen = new Set<string>();
  for (const h of row.holders) {
    if (!h || typeof h.login !== "string" || !/^[a-z\d][a-z\d-]{0,38}$/i.test(h.login)
      || !Number.isSafeInteger(h.comment) || h.comment < 1 || h.comment > row.through
      || typeof h.expires !== "string" || !Number.isFinite(Date.parse(h.expires))
      || seen.has(h.login.toLowerCase()) || (thread && thread.get(h.comment) !== h.login)) return;
    seen.add(h.login.toLowerCase());
    if (Date.parse(h.expires) > now) holders.push({ login: h.login, expires: h.expires, comment: h.comment });
  }
  return { limit: row.limit, holders };
}

export async function attachClaims(requests: HelpRequest[], detail = false) {
  const open = requests.filter(r => r.source === "github" && r.status === "open");
  if (!open.length) return;
  const roster = await fetchClaimRoster();
  if (!roster) return;
  for (const item of open) {
    const claims = readClaims(roster[item.issueNumber ?? ""], item, detail);
    if (!claims) continue;
    item.claims = claims;
    if (claims.holders.length >= claims.limit) item.status = "paired";
  }
}
