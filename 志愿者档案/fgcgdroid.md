# fly fish 209

[GitHub · FGCGDroid](https://github.com/FGCGDroid) · [登记帖 #11](https://github.com/wanhenger/suanli-xiaxiang/issues/11) · [补充登记 #18](https://github.com/wanhenger/suanli-xiaxiang/issues/18) · [志愿者荣誉墙](../志愿者荣誉墙.md) · [贡献成果汇总](../贡献成果汇总.md)

<!-- totals:start -->
> [最新进度](../贡献成果汇总.md#prs-fgcgdroid) · 6 份上游 PR · 3 份已合并 · 2 份开放 · 1 份关闭未采纳
<!-- totals:end -->

以下手写记录保留登记时的进度和验证条件。

截至 2026 年 12 月 30 日（北京时间），向 **5 个上游项目提交 5 份 PR**，其中 **1 份已合并、4 份开放**。提交账号和进度已按上游记录核对，测试结果由志愿者在登记帖和 PR 中提供。

## 已合并 · 1 份

| 上游 PR | 改动 | 验证与限制 |
| --- | --- | --- |
| [anjalisrgi/envguard #4](https://github.com/anjalisrgi/envguard/pull/4) | 扩展凭据检测规则，覆盖 Hugging Face、npm、Azure Storage 和 SAS 令牌。识别示例占位符，避免把配置模板当作真实凭据。 | 志愿者报告 53 项测试通过。新增回归测试检查 JSON 和 GitHub 注释中不会出现凭据原文。 |

## 开放 · 4 份

| 上游 PR | 改动 | 验证与限制 |
| --- | --- | --- |
| [yeixio/air-mixer #79](https://github.com/yeixio/air-mixer/pull/79) | 增加 `--data-dir` 参数，启动服务器时就能指定数据目录。明确命令行、环境变量、配置文件、默认值的优先顺序。 | 核对配置优先级和帮助输出，完成 Go 测试、静态检查与构建。受本地环境限制，未完成竞态检测。 |
| [getpanorama/panorama #64](https://github.com/getpanorama/panorama/pull/64) | 新增 Python 示例，按月列出有报价日的 PTAX 汇率，计算当月平均卖出价，并在所选月份超出数据范围时给出提示。 | 示例验证、9 项文档测试和 SPDX 检查通过。 |
| [Khan-ipak/karvon #59](https://github.com/Khan-ipak/karvon/pull/59) | 在仓库页按货主汇总库存重量，计算总量，排除已清空的批次。补齐 4 种语言的文案。 | 覆盖分组、总量和零库存场景，140 项测试通过，1 项跳过。 |
| [rohitdi/linkinbio-generator #6](https://github.com/rohitdi/linkinbio-generator/pull/6) | 支持在 YAML 中用 `accentColor` 和 `fontFamily` 自定义主题强调色与字体。 | 覆盖默认值、自定义配置和非法输入。9 项测试和 TypeScript 构建通过。 |

[补充进展](https://github.com/wanhenger/suanli-xiaxiang/issues/18) · [返回首页](../README.md)

<!-- registration:start -->
## 自动收录的登记

[登记帖 #11](https://github.com/wanhenger/suanli-xiaxiang/issues/11) · [登记帖 #18](https://github.com/wanhenger/suanli-xiaxiang/issues/18) · [登记帖 #23](https://github.com/wanhenger/suanli-xiaxiang/issues/23)

| 上游 PR | 进度 |
| --- | --- |
| [Khan-ipak/karvon #62](https://github.com/Khan-ipak/karvon/pull/62) | 开放 |
<!-- registration:end -->
