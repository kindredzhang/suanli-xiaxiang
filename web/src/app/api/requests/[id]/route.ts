import { NextResponse } from "next/server";
import { getFeedItem } from "@/lib/feed";
import { MAIN_REPO_URL } from "@/lib/repo";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

/** GET：单条求助详情。id = `gh-<Issue 编号>`（主仓库）或 `site-<id>`（站内历史登记） */
export async function GET(_req: Request, ctx: Ctx) {
  const { id } = await ctx.params;
  if (!/^(gh|site)-[1-9]\d*$/.test(id)) return NextResponse.json({ error: "BAD_ID" }, { status: 400 });
  const result = await getFeedItem(id);
  if (!result.ok) {
    const status = result.error === "BAD_ID" ? 400 : result.error === "NOT_FOUND" ? 404 : 503;
    return NextResponse.json({ error: result.error }, { status });
  }
  return NextResponse.json({ request: result.request });
}

/** 改状态已停用：认领、进度更新都回到主仓库对应 Issue 完成 */
export async function PATCH() {
  return NextResponse.json(
    { error: "READ_ONLY", message: `站内改状态已停用：请回到主仓库对应 Issue 更新进度（${MAIN_REPO_URL}）。` },
    { status: 405 },
  );
}
