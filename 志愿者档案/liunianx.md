# liunianx

[GitHub · liunianx](https://github.com/liunianx) · [登记帖 #13](https://github.com/wanhenger/suanli-xiaxiang/issues/13) · [志愿者荣誉墙](../志愿者荣誉墙.md) · [贡献成果汇总](../贡献成果汇总.md)

<!-- totals:start -->
> [最新进度](../贡献成果汇总.md#prs-liunianx) · 2 份上游 PR · 2 份开放
<!-- totals:end -->

以下手写记录保留登记时的进度和验证条件。

截至 2026 年 12 月 30 日（北京时间），向 **2 个上游项目提交 2 份 PR**，均为开放状态。提交账号和进度已按上游记录核对，以下验证范围来自志愿者的 PR 说明。

## 开放 · 2 份

| 上游 PR | 改动 | 验证与限制 |
| --- | --- | --- |
| [cjkrolak/ThermostatSupervisor #1602](https://github.com/cjkrolak/ThermostatSupervisor/pull/1602) | 修复本地调试时切换工作目录就可能找不到相邻源码的问题。改为从项目源码位置查找，保留正常安装时的导入方式。 | 用模拟的相邻仓库复现跨目录导入，回归测试、Flake8 和复杂度检查通过。未连接实体温控器或摄像头。 |
| [thetonk/ElearnObot #18](https://github.com/thetonk/ElearnObot/pull/18) | 为 Discord 的文件和讨论菜单增加课程翻页，解决第 26 门及之后的课程无法选择的问题。切换课程时重置内容页码。 | 用 SQLite 测试数据和模拟交互，验证两个菜单都能选到第 27 门课，覆盖前后翻页及单页显示。未连接线上 Discord 或 Moodle。 |

[补充进展](https://github.com/wanhenger/suanli-xiaxiang/issues/13) · [返回首页](../README.md)
