import { fetchCommunityStats } from "@/lib/community";
import { CONTRIBUTIONS_URL, HONOR_WALL_URL } from "@/lib/repo";
import { Icon } from "./Icon";

const outside = { target: "_blank", rel: "noopener noreferrer" };

export async function CommunityStats() {
  const stats = await fetchCommunityStats();
  if (!stats) return null;

  const metrics = [
    { key: "people", label: "志愿者", href: HONOR_WALL_URL },
    { key: "projects", label: "参与项目", href: CONTRIBUTIONS_URL },
    { key: "pulls", label: "提交 PR", href: CONTRIBUTIONS_URL },
    { key: "accepted", label: "获采纳 PR", href: CONTRIBUTIONS_URL },
  ] as const;

  return (
    <section className="community-stats" aria-label="社区贡献统计">
      <div className="wrap">
        {metrics.map(({ key, label, href }) => (
          <a key={key} href={href} {...outside}>
            <span className={`pixel-stat ${key}`} aria-hidden="true" />
            <span><strong>{stats[key]}</strong>{label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

// 摘自志愿者荣誉墙，保留公开署名和原始 PR。更换案例时一并核对这两项。
const stories = [
  {
    project: "logo2pdf", author: "小白龙 Mars",
    title: "旋转页面上消失的水印",
    text: "测试能读出文字，水印却不见了。小白龙 Mars 把 PDF 逐页渲染成图片，修复了横版和旋转页上的水印，并验证了六种版式。",
    url: "https://github.com/willygroup/logo2pdf/pull/30",
  },
  {
    project: "OmniForge", author: "Fika",
    title: "再扫一次，找到了第二处错误",
    text: "修正一组写反的坐标后，Fika 逐一解码了 25 个版本的二维码，发现从第 7 版起还漏画了部分对齐图案。",
    url: "https://github.com/asny374/OmniForge/pull/19",
  },
  {
    project: "BackupX", author: "lixbyte",
    title: "同一秒的两项备份，该导出哪一项？",
    text: "两项备份同时触发，日历里只该出现选中的那项。lixbyte 逐条核对导出文件，把这次检查变成了三项回归测试。",
    url: "https://github.com/Awuqing/BackupX/pull/240",
  },
];

export function CommunityStories() {
  return (
    <section className="wrap community" aria-labelledby="community-title">
      <div className="community-heading">
        <h2 id="community-title">我们一起做成的事</h2>
        <a className="text-link" href={CONTRIBUTIONS_URL} {...outside}>全部成果 <Icon name="external" size={16} /></a>
      </div>
      <div className="stories">
        {stories.map(story => (
          <a className="story" key={story.project} href={story.url} {...outside}>
            <div className="story-meta">
              <strong>{story.project}</strong>
              {story.author}
              <Icon name="external" size={16} />
            </div>
            <h3>{story.title}</h3>
            <p>{story.text}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
