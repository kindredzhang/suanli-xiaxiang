export type RequestStatus = "open" | "paired" | "solved" | "closed";

export const STATUS_LABEL: Record<RequestStatus, string> = {
  open: "求援中",
  paired: "已对接",
  solved: "已解决",
  closed: "已关闭",
};

/** 作者可做的状态流转（站内登记保留给以后恢复写入时用；当前站内只读） */
export const STATUS_TRANSITIONS: Record<RequestStatus, RequestStatus[]> = {
  open: ["paired", "closed"],
  paired: ["solved", "closed"],
  solved: [],
  closed: [],
};

/** 一条求助来自哪里：主仓库的 `[求助]` Issue，还是网站自己的登记（历史数据，只读） */
export type RequestSource = "github" | "site";

export const SOURCE_LABEL: Record<RequestSource, string> = {
  github: "主仓库 Issue",
  site: "站内登记",
};

export interface RequestComment {
  id: number;
  author: string;
  authorImage: string | null;
  text: string;
  createdAt: string;
}

export interface HelpRequest {
  /** 主仓库确认的有效名额。没有数据时不得当成无人认领。 */
  claims?: {
    limit: number;
    holders: Array<{ login: string; comment: number; expires: string }>;
  };
  /** 统一 id：主仓库 Issue 用 `gh-<编号>`，站内登记用 `site-<id>` */
  id: string;
  source: RequestSource;
  /** 项目：owner/repo（解析不到时为空串，页面用 title 兜底） */
  repo: string;
  /** 原帖标题（主仓库 Issue 去掉 `[求助]` 前缀后的标题）；站内登记为 null */
  title: string | null;
  /** 求助模板里的「项目或原 Issue 链接」（主仓库 Issue 才有） */
  projectUrl: string | null;
  /** 原帖链接：主仓库 Issue 地址（主仓库来源），或项目对应的外部 Issue（站内登记） */
  issueUrl: string | null;
  issueNumber: string | null;
  summary: string;
  /** 求助模板里的「复现步骤、环境和已尝试的方法」 / 「希望得到什么帮助？」（主仓库 Issue 才有） */
  repro: string;
  goal: string;
  status: RequestStatus;
  /** Better Auth 的 user.id（仅站内登记） */
  authorId: string | null;
  author: string;
  authorImage: string | null;
  createdAt: string;
  /** 评论数（主仓库 Issue 列表只有数量，详情页再拉全文） */
  commentCount: number;
  /** 已加载的评论：站内登记直接带全量；主仓库 Issue 在详情页按需加载 */
  comments: RequestComment[];
  /** GitHub 评论分页没有完整读取，已读取的评论仍可查看。 */
  commentsIncomplete?: boolean;
}
