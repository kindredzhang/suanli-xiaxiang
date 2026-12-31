"use client";

import { useState } from "react";
import type { HelpRequest } from "@/lib/types";
import { CLAIM_BOARD_URL } from "@/lib/repo";

const outside = { target: "_blank", rel: "noopener noreferrer" };

export function ClaimSlots({ item, detail = false }: { item: HelpRequest; detail?: boolean }) {
  const [feedback, setFeedback] = useState("");
  if (item.source !== "github" || !item.issueUrl || item.status === "closed" || item.status === "solved") return null;
  const claims = item.commentsIncomplete ? undefined : item.claims;
  const board = <a className="text-link" href={CLAIM_BOARD_URL} {...outside}>查看认领看板</a>;
  if (!claims) {
    return <p className="claim-pending">名额核对中 · {board}</p>;
  }
  const { holders, limit } = claims;
  const full = holders.length >= limit;
  const summary = (
    <div className={full ? "claim-line full" : "claim-line"}>
      <span className="claim-meter" aria-hidden="true">
        {Array.from({ length: limit }, (_, i) => <i key={i} className={i < holders.length ? "taken" : ""} />)}
      </span>
      <strong>已认领 {holders.length}/{limit}</strong>
      <span>{full ? "已满员" : `还可认领 ${limit - holders.length} 人`}</span>
    </div>
  );
  if (!detail) return summary;

  async function copyClaim() {
    try {
      await navigator.clipboard.writeText("/认领\n");
      setFeedback("已复制。请到原帖粘贴，第二行写上分工并发送。");
    } catch {
      setFeedback("请手动复制 /认领 ，发到原帖第一行。");
    }
  }

  return (
    <section className="claim-panel" aria-label="志愿者认领">
      {summary}
      {holders.map(h => (
        <div className="claim-person" key={h.comment}>
          <a className="text-link" href={`${item.issueUrl}#issuecomment-${h.comment}`} {...outside}>
            @{h.login} · 查看分工
          </a>
          <time dateTime={h.expires}>
            {new Date(h.expires).toLocaleString("zh-CN", {
              timeZone: "Asia/Shanghai", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit",
            })} 到期（北京时间）
          </time>
        </div>
      ))}
      {full ? (
        <p>名额已满，请先看分工。可以在原帖补充线索，空出名额后再申请，满员期间不排队。</p>
      ) : (
        <>
          <p>请先看已有回复。在 GitHub 原帖发新评论，首行单独写 <code>/认领</code>，第二行写分工，例如「复测安卓端」。</p>
          <button className="btn outline" type="button" onClick={copyClaim}>复制认领指令</button>
          {feedback && <p role="status">{feedback}</p>}
        </>
      )}
      <p>按评论顺序分配，确认上榜后再开工。每人保留 72 小时。{board}</p>
      <p>另发评论可 <code>/续领</code>、<code>/释放</code> 或 <code>/完成</code>。名单更新需要一点时间，稍后刷新核对。</p>
    </section>
  );
}
