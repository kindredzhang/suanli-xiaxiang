# kindredzhang

[GitHub · kindredzhang](https://github.com/kindredzhang) · [算力下乡官网](https://mutualgrid.online) · [网站源码](../web/) · [志愿者荣誉墙](../志愿者荣誉墙.md) · [社区建设记录](../贡献成果汇总.md#社区建设)

## 把主仓库的求助带到线上

kindredzhang 发起并开发了算力下乡官网初版，搭建线上求助墙，负责网站的部署与维护。2026 年 12 月 30 日，他通过 [主仓库 PR #19](https://github.com/wanhenger/suanli-xiaxiang/pull/19) 将网站源码和原始提交历史一起带入 `web/` 目录。

- **找求助**。把主仓库的求助帖整理成卡片，支持按状态筛选，在详情页阅读问题、复现步骤和原帖评论。
- **一起接单**。将求助、认领、讨论和进度更新引回 GitHub 原帖，停用站内独立写入。志愿者从网页和仓库进入时能在同一处继续讨论。
- **留下贡献记录**。将官网的登记入口、贡献成果和志愿者荣誉墙接到主仓库。

## 交付与验收

| 社区建设 | 交付依据 | 验收结果 |
| --- | --- | --- |
| 官网初版及求助墙接入 | [#19](https://github.com/wanhenger/suanli-xiaxiang/pull/19) · [只读接入改动](https://github.com/wanhenger/suanli-xiaxiang/commit/d45e4f3f7ba7c51ebcd56286c592432b4b87acd3) · [合并记录](https://github.com/wanhenger/suanli-xiaxiang/commit/b30287186bc10fd54a1cbe8dd56cb33961d0475e) | 已合并。验收时网站与主仓库的 8 条求助一致，[知知 #9](https://github.com/wanhenger/suanli-xiaxiang/issues/9) 的原帖链接和评论核对通过。 |
| 官网群聊入口 | [#20](https://github.com/wanhenger/suanli-xiaxiang/pull/20) · [合并记录](https://github.com/wanhenger/suanli-xiaxiang/commit/1afd7dcd3e97bd1d5358067cbba00936e8b73133) | 已合并。本地生产构建验证了手机和桌面上的群号复制、抖音群码过期提示，以及回到主仓库提交求助的入口。 |
| 群聊满员提示与分流 | [#39](https://github.com/wanhenger/suanli-xiaxiang/pull/39) · [合并记录](https://github.com/wanhenger/suanli-xiaxiang/commit/f86e9769c3c696f4470d1735a04693120c49d8e5) | 已合并并上线。抖音 2 群和 QQ 群可以复制群号，1 群标注满员并隐藏复制按钮。线上核对三张群码及 320、390、1440 像素宽度。 |

2026 年 12 月 30 日，kindredzhang 将主仓库的[分页修复](https://github.com/wanhenger/suanli-xiaxiang/commit/d4d537eb02a2329ae51f2370336e4bc4f8897d57)同步至[用于部署的 Fork](https://github.com/wanhenger/suanli-xiaxiang/pull/19#issuecomment-8216038849)。[线上复核](https://github.com/wanhenger/suanli-xiaxiang/pull/19#issuecomment-8219206419)覆盖桌面和两种手机宽度。8 条求助分两页展示，按状态筛选后回到第一页，原帖链接和评论核对通过。

2026 年 12 月 31 日，kindredzhang 合并了[官网认领功能同步 PR](https://github.com/kindredzhang/suanli-xiaxiang/pull/1)，并[确认发布来源](https://github.com/wanhenger/suanli-xiaxiang/pull/19#issuecomment-8247880161)仍是部署仓库的 `main`。验收时 12 条求助分两页显示，开放求助名额与主仓库看板一致，已关闭的求助不再显示认领操作。

三份主仓库 PR 计入社区建设。部署同步随相应功能记录，不重复计数。

[查看官网使用说明](../web/README.md) · [返回首页](../README.md)
