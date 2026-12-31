import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import { MAIN_REPO_URL } from "@/lib/repo";

export default function CommentMarkdown({ text }: { text: string }) {
  return (
    <div className="comment-markdown">
      <Markdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        skipHtml
        components={{
          a({ href, children }) {
            if (!href) return <>{children}</>;
            let url: URL;
            try {
              url = new URL(href, MAIN_REPO_URL + "/");
            } catch {
              return <>{children}</>;
            }
            if (!["http:", "https:", "mailto:"].includes(url.protocol)) return <>{children}</>;
            return <a href={url.href} target="_blank" rel="noopener noreferrer ugc">{children}</a>;
          },
          // 避免打开评论时自动请求第三方图片。
          img({ src, alt }) {
            return typeof src === "string" && /^https?:\/\//i.test(src)
              ? <a href={src} target="_blank" rel="noopener noreferrer ugc">{alt || "查看图片"}</a>
              : <>{alt}</>;
          },
          table({ children }) {
            return <div className="comment-table"><table>{children}</table></div>;
          },
        }}
      >
        {text}
      </Markdown>
    </div>
  );
}
