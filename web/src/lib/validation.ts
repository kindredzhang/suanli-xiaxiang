/**
 * 校验规则：
 * - repo 接受 owner/repo、仓库 URL、个人主页 URL（GitHub）
 * - issue 选填；填了就必须是 github.com/<owner>/<repo>/issues/<number>，且归属与 repo 一致
 * - summary 1~120 字
 */

/** 把用户输入的仓库地址归一化成 owner/repo 或 owner；非法返回 "" */
export function parseProject(raw: string): string {
  const value = String(raw ?? "").trim();
  const isGithubUrl = /^(?:https?:\/\/)?(?:www\.)?github\.com\//i.test(value);
  let name = value.replace(/^(?:https?:\/\/)?(?:www\.)?github\.com\//i, "");
  if (isGithubUrl) name = name.split(/[?#]/)[0];
  name = name.replace(/\/+$/, "").replace(/\.git$/i, "");
  if (!/^[a-z\d][a-z\d-]{0,38}(?:\/(?!\.{1,2}$)[\w.-]{1,100})?$/i.test(name)) return "";
  return name;
}

export interface ParsedIssue {
  repo: string;
  url: string;
  number: string;
}

export function parseIssueUrl(raw: string): ParsedIssue | null {
  const m = String(raw ?? "")
    .trim()
    .match(
      /^https?:\/\/(?:www\.)?github\.com\/([\w-]+\/(?!\.{1,2}\/)[\w.-]+)\/issues\/([1-9]\d*)\/?(?:[?#].*)?$/i,
    );
  if (!m) return null;
  return { repo: m[1], url: `https://github.com/${m[1]}/issues/${m[2]}`, number: m[2] };
}

export interface NewRequestInput {
  repo: string;
  /** 选填：空字符串 / undefined / null 都表示不附 issue */
  issue?: string | null;
  summary: string;
}

export type FieldErrors = Partial<Record<keyof NewRequestInput, string>>;

export function validateNewRequest(input: NewRequestInput): {
  ok: boolean;
  errors: FieldErrors;
  normalized?: {
    repo: string;
    issueUrl: string | null;
    issueNumber: string | null;
    summary: string;
  };
} {
  const errors: FieldErrors = {};
  const repo = parseProject(input.repo);
  if (!repo) errors.repo = "请输入 GitHub 仓库名或地址。";

  // issue 选填：留空直接通过；填了才校验格式与归属
  const rawIssue = String(input.issue ?? "").trim();
  const issue = rawIssue ? parseIssueUrl(rawIssue) : null;
  if (rawIssue && !issue) {
    errors.issue = "请粘贴以 /issues/编号 结尾的 GitHub 链接。";
  } else if (issue && repo) {
    const expected = repo.includes("/") ? issue.repo : issue.repo.split("/")[0];
    if (repo.toLowerCase() !== expected.toLowerCase()) {
      errors.issue = "请选择或粘贴该项目的 Issue 链接。";
    }
  }

  const summary = input.summary.trim();
  if (!summary || [...summary].length > 120) errors.summary = "请用 1 至 120 个字说明诉求。";

  if (Object.keys(errors).length === 0) {
    return {
      ok: true,
      errors,
      normalized: {
        // 没附 issue 时 repo 用用户填的（可能只是 owner）；附了 issue 用 issue 里的 owner/repo 归一化
        repo: issue ? issue.repo : repo,
        issueUrl: issue ? issue.url : null,
        issueNumber: issue ? issue.number : null,
        summary,
      },
    };
  }
  return { ok: false, errors };
}
