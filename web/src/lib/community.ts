import { MAIN_REPO } from "./repo";

/** 只读 scripts/contributions.py 生成的统计首行。参与项目包括非 PR 贡献，获采纳包括手动采纳。 */
export function parseCommunityStats(report: string) {
  const block = report.match(/<!-- stats:start -->([\s\S]*?)<!-- stats:end -->/)?.[1];
  const headline = block?.trim().split(/\r?\n/, 1)[0];
  if (!headline) return null;

  const people = Number(headline.match(/\*\*(\d+) 位志愿者\*\*/)?.[1]);
  const projects = Number(headline.match(/\*\*(\d+) 个上游项目\*\*/)?.[1]);
  const pulls = Number(headline.match(/\*\*(\d+) 份 PR\*\*/)?.[1]);
  const accepted = Number(headline.match(/\*\*(\d+) 份获采纳\*\*/)?.[1]);
  if (![people, projects, pulls, accepted].every(Number.isSafeInteger) || accepted > pulls) return null;
  return { people, projects, pulls, accepted };
}

export async function fetchCommunityStats() {
  try {
    const res = await fetch(`https://raw.githubusercontent.com/${MAIN_REPO}/main/贡献成果汇总.md`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(3000),
    });
    return res.ok ? parseCommunityStats(await res.text()) : null;
  } catch {
    // 汇总不可用时不显示数字，求助墙和案例仍可独立展示。
    return null;
  }
}
