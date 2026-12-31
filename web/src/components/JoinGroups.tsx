"use client";

import { useEffect, useState } from "react";
import { formatExpiry, isGroupQrExpired, OFFICIAL_GROUPS, type ChatGroup } from "@/lib/groups";
import { HELP_FORM_URL, MAIN_REPO_URL } from "@/lib/repo";
import { Icon } from "./Icon";

function ext(href: string): { href: string; target: string; rel: string } {
  return { href, target: "_blank", rel: "noopener noreferrer" };
}

/** 加入群聊页（#join）：两个官方群的二维码 + 群号复制 */
export function JoinGroups({ onBack }: { onBack: () => void }) {
  const [copied, setCopied] = useState<string | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  // 只在浏览器里判断有效期，避免 SSR 与客户端时间不一致导致 hydration 警告
  useEffect(() => {
    // 页面跨过北京时间零点时也更新过期提示，切回标签页后重新核对。
    let timer: number;
    const refresh = () => {
      window.clearTimeout(timer);
      const current = new Date();
      setNow(current);
      const day = 86_400_000;
      const elapsed = (current.getTime() + 8 * 3_600_000) % day;
      timer = window.setTimeout(refresh, day - elapsed);
    };
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = async (group: ChatGroup) => {
    try {
      await navigator.clipboard.writeText(group.number);
      setCopied(group.number);
    } catch {
      // 剪贴板不可用时不报错：群号本身是可选中的文字
      setCopied(null);
    }
  };

  return (
    <section className="wrap subpage join" id="join" aria-labelledby="join-title">
      <a
        className="back"
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          onBack();
        }}
      >
        <Icon name="back" />
        返回求助墙
      </a>

      <div className="panel sheet">
        <h1 className="page-heading" id="join-title" tabIndex={-1}>
          加入算力下乡服务区
        </h1>
        <p className="hint intro">
          群里可以聊进展、找搭档、顺手问一句。正式求助、认领和进度更新还是走主仓库 Issue ——
          这样每一份帮助都留得下来。
        </p>

        <div className="join-grid">
          {OFFICIAL_GROUPS.map((g) => {
            const expired = now ? isGroupQrExpired(g, now) : false;
            const full = Boolean(g.full);
            return (
              <article className={`join-card${full ? " is-full" : ""}`} key={g.number}>
                <header className="join-card-head">
                  <span className={`join-tag ${g.platform === "抖音" ? "douyin" : "qq"}`}>{g.platform}群</span>
                  <h2>{g.name}</h2>
                  {full ? <span className="join-full-badge">已满员</span> : null}
                </header>
                <div className={`join-qr${expired || full ? " expired" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.qr} alt={g.qrAlt} width={220} height={220} />
                  {full ? (
                    <span className="join-qr-mask full">已满员</span>
                  ) : expired ? (
                    <span className="join-qr-mask">二维码已过期</span>
                  ) : null}
                </div>
                <p className="join-howto">{g.howto}</p>
                <div className="join-number-row">
                  <span className="join-number-label">群号</span>
                  <code className="join-number">{g.number}</code>
                  {full ? null : (
                    <button type="button" className="btn outline join-copy" onClick={() => void copy(g)}>
                      {copied === g.number ? "已复制" : "复制群号"}
                    </button>
                  )}
                </div>
                {g.expiresAt && !full ? (
                  <p className={`join-expiry${expired ? " is-expired" : ""}`}>
                    {expired
                      ? `二维码已于 ${formatExpiry(g.expiresAt)} 过期：${g.searchHint}`
                      : `该二维码有效期至 ${formatExpiry(g.expiresAt)}，过期后${g.searchHint}`}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>

      <div className="panel sheet join-fallback">
        <h2>群满了 / 码失效了？</h2>
        <p className="hint">
          直接去主仓库提交求助或贡献登记，一样有人看到。
        </p>
        <div className="join-fallback-links">
          <a className="btn primary" {...ext(HELP_FORM_URL)}>
            <Icon name="plus" size={18} />
            发起求助
          </a>
          <a className="btn outline" {...ext(MAIN_REPO_URL)}>
            <Icon name="repo" size={18} />
            去主仓库看看
          </a>
        </div>
      </div>
    </section>
  );
}
