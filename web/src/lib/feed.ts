/**
 * 求助墙的数据来源：主仓库 `[求助]` Issue（主）+ 站内登记（历史，只读）。
 * 两种来源合并成同一个列表展示，各自保留来源标记。
 */
import { commentToRequestComment, fetchIssue, fetchIssueComments, issueToRequest, listGithubRequests } from "./github-issues";
import { getSiteRequest, listSiteRequests } from "./requests";
import type { HelpRequest } from "./types";
import { attachClaims } from "./claims";

export interface FeedResult {
  requests: HelpRequest[];
  /** 主仓库 Issue 拉取失败时的原因（站内登记仍会返回） */
  sourceError: string | null;
  githubCount: number;
  siteCount: number;
}

function byNewest(a: HelpRequest, b: HelpRequest): number {
  if (a.createdAt === b.createdAt) return a.id < b.id ? 1 : -1;
  return a.createdAt < b.createdAt ? 1 : -1;
}

/** 合并后的全部求助，新的在前 */
export async function listFeed(): Promise<FeedResult> {
  const [gh, site] = await Promise.all([
    listGithubRequests(),
    listSiteRequests().catch(() => [] as HelpRequest[]),
  ]);
  const requests = [...gh.requests, ...site].sort(byNewest);
  if (gh.ok) await attachClaims(gh.requests);
  return {
    requests,
    sourceError: gh.ok ? null : (gh.error ?? "UNKNOWN"),
    githubCount: gh.requests.length,
    siteCount: site.length,
  };
}

export type FeedItemResult =
  | { ok: true; request: HelpRequest }
  | { ok: false; error: string };

/** 单条详情。主仓库 Issue 会顺带拉一级评论；区分不存在与上游限流/网络失败 */
export async function getFeedItem(id: string): Promise<FeedItemResult> {
  const gh = id.match(/^gh-([1-9]\d*)$/);
  if (gh) {
    const number = Number(gh[1]);
    if (!Number.isSafeInteger(number)) return { ok: false, error: "BAD_ID" };
    const res = await fetchIssue(number);
    if (!res.ok || !res.issue) return { ok: false, error: res.error ?? "UNKNOWN" };
    const cs = await fetchIssueComments(number);
    const item = issueToRequest(res.issue, cs.comments.map(commentToRequestComment));
    if (!cs.ok) {
      item.commentsIncomplete = true;
      item.commentCount = Math.max(item.commentCount, res.issue.comments);
    } else if (cs.comments.length === res.issue.comments) {
      await attachClaims([item], true);
    }
    return { ok: true, request: item };
  }
  const site = id.match(/^site-([1-9]\d*)$/);
  if (site) {
    const num = Number(site[1]);
    if (!Number.isSafeInteger(num)) return { ok: false, error: "BAD_ID" };
    try {
      const item = await getSiteRequest(num);
      return item ? { ok: true, request: item } : { ok: false, error: "NOT_FOUND" };
    } catch (e) {
      if (e instanceof Error && e.message === "DATABASE_URL is not set") {
        return { ok: false, error: "NOT_FOUND" };
      }
      return { ok: false, error: "DB_ERROR" };
    }
  }
  return { ok: false, error: "BAD_ID" };
}
