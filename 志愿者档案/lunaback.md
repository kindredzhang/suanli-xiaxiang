# lunaBack

[GitHub · lunaBack](https://github.com/lunaBack) · [志愿者荣誉墙](../志愿者荣誉墙.md) · [贡献汇总](../贡献成果汇总.md#prs-lunaback)

<!-- totals:start -->
> [最新进度](../贡献成果汇总.md#prs-lunaback) · 16 份上游 PR · 13 份已合并 · 3 份开放
<!-- totals:end -->

## 让求助墙在 GitHub 暂时不可用时也能指路

从[热电研究台 #25](https://github.com/wanhenger/suanli-xiaxiang/issues/25)的链接末尾多了一个井号，到直接打开详情页却一直加载，lunaBack 用真实求助和离线测试核对了官网的异常情况。

[主仓库 PR #30](https://github.com/wanhenger/suanli-xiaxiang/pull/30) 已合并。求助墙可以识别带参数的项目链接，区分 GitHub 限流和原帖不存在，并在读取受限时提供原帖入口。维护者在合并时另加了[缓存失效保护](https://github.com/wanhenger/suanli-xiaxiang/commit/0d9bd121acba50289500455f6a7dc5e60da130fc)。本地生产构建和手机、桌面浏览器验证通过，未连接真实历史数据库。

## 参与的上游项目

[登记帖 #29](https://github.com/wanhenger/suanli-xiaxiang/issues/29) 和后续评论记录了热电研究台的输入与后处理测试、EQReply 的长期记忆与迁移功能、QuotaGlass 的额度估算和刷新修复。官网工作另列入[社区建设](../贡献成果汇总.md#社区建设)。

<!-- registration:start -->
## 自动收录的登记

[登记帖 #29](https://github.com/wanhenger/suanli-xiaxiang/issues/29)

| 上游 PR | 进度 |
| --- | --- |
| [Awuqing/BackupX #245](https://github.com/Awuqing/BackupX/pull/245) | 开放 · [求助 #1](https://github.com/wanhenger/suanli-xiaxiang/issues/1#issuecomment-8242824695) |
| [dkren821/thermoelectric-workbench #3](https://github.com/dkren821/thermoelectric-workbench/pull/3) | 已合并 · [求助 #25](https://github.com/wanhenger/suanli-xiaxiang/issues/25#issuecomment-8228633343) |
| [Jay1023CN/QuotaGlass #53](https://github.com/Jay1023CN/QuotaGlass/pull/53) | 已合并 · [求助 #24](https://github.com/wanhenger/suanli-xiaxiang/issues/24#issuecomment-8230607150) |
| [Jay1023CN/QuotaGlass #72](https://github.com/Jay1023CN/QuotaGlass/pull/72) | 开放 · [求助 #56](https://github.com/wanhenger/suanli-xiaxiang/issues/56#issuecomment-8307623984) |
| [kkloas/astrbot_plugin_name_fight #4](https://github.com/kkloas/astrbot_plugin_name_fight/pull/4) | 已合并 · [求助 #31](https://github.com/wanhenger/suanli-xiaxiang/issues/31#issuecomment-8242981890) |
| [li20240713/EQReply #23](https://github.com/li20240713/EQReply/pull/23) | 已合并 · [求助 #8](https://github.com/wanhenger/suanli-xiaxiang/issues/8#issuecomment-8228801648) |
| [li20240713/EQReply #24](https://github.com/li20240713/EQReply/pull/24) | 已合并 |
| [li20240713/EQReply #25](https://github.com/li20240713/EQReply/pull/25) | 已合并 |
| [li20240713/EQReply #26](https://github.com/li20240713/EQReply/pull/26) | 已合并 |
| [li20240713/EQReply #27](https://github.com/li20240713/EQReply/pull/27) | 已合并 |
| [li20240713/EQReply #29](https://github.com/li20240713/EQReply/pull/29) | 已合并 |
| [li20240713/EQReply #31](https://github.com/li20240713/EQReply/pull/31) | 已合并 |
| [li20240713/EQReply #32](https://github.com/li20240713/EQReply/pull/32) | 已合并 |
| [li20240713/EQReply #33](https://github.com/li20240713/EQReply/pull/33) | 已合并 |
| [li20240713/EQReply #35](https://github.com/li20240713/EQReply/pull/35) | 开放 |
| [li20240713/EQReply #36](https://github.com/li20240713/EQReply/pull/36) | 已合并 |
<!-- registration:end -->
