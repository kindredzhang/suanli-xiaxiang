# joren1666-dev

[GitHub 主页](https://github.com/joren1666-dev) · [登记帖 #3](https://github.com/wanhenger/suanli-xiaxiang/issues/3) · [志愿者荣誉墙](../志愿者荣誉墙.md) · [贡献成果汇总](../贡献成果汇总.md)

<!-- totals:start -->
> [最新进度](../贡献成果汇总.md#prs-joren1666-dev) · 83 份上游 PR · 21 份已合并 · 62 份关闭未采纳
<!-- totals:end -->

## 后续参与的社区求助

在[知知 #17 的成片与工作流评审](https://github.com/wanhenger/suanli-xiaxiang/issues/17#issuecomment-8211164657)中，对照第一集成片和脱敏快照，给出声音与口型、换装重影、主持人表演和发布前复核等七方面建议。这次交付按评审记录，未实测观众留存。

在[个人财务工作台 #26](https://github.com/wanhenger/suanli-xiaxiang/issues/26#issuecomment-8226038169)中，joren1666-dev 和其他志愿者协调分工，补充配置校验和无库测试，拆分前端逻辑，处理上传队列的中断恢复。两份 PR 均已合并。

在[热电研究台 #25](https://github.com/wanhenger/suanli-xiaxiang/issues/25)中，首轮复测指出了容差临界值的问题。后续由 [pingan-hub 独立复现并提交修复](https://github.com/dkren821/thermoelectric-workbench/pull/2)。两人的 PR 按各自的提交和状态记录。

## 首批登记

以下手写记录保留登记时的进度和验证条件。

截至 2026 年 12 月 30 日 13:20（北京时间），向 **55 个上游项目提交 80 份 PR**，其中 [17 份已合并](#已合并)、[59 份开放](#开放)、[4 份关闭未采纳](#关闭未采纳)。另有 [1 份补丁和 2 项复现与验证](#其他协作)，均通过 Issue 交付，单独统计。

[登记帖 #3](https://github.com/wanhenger/suanli-xiaxiang/issues/3) 包含[档案更新 #6](https://github.com/wanhenger/suanli-xiaxiang/pull/6)、[补充登记 #7](https://github.com/wanhenger/suanli-xiaxiang/pull/7) 和[求助 #8 的交付](https://github.com/wanhenger/suanli-xiaxiang/issues/8#issuecomment-8208067689)。按上游仓库和 PR 编号去重，档案更新本身不计入上游 PR。

本地验证结果由志愿者提供，使用 Windows 环境，代码与测试有 OpenAI Codex 和 Antigravity 协助。前批记录由维护者核对公开链接、作者和上游状态，另行复核的范围见 ao5 记录。

## 已合并

| 上游 PR | 原问题与改动 | 本地验证与限制 | 进度 |
| --- | --- | --- | --- |
| [artimora/kronos #18](https://github.com/artimora/kronos/pull/18) | [服务器支持取消监听](https://github.com/artimora/kronos/issues/17)。空闲时可立即停止，正在处理的请求仍可完成响应。 | Windows 上完成 .NET 10 回归测试，36 轮本机端口复用验证通过，其中 24 轮有请求正在处理。 | 已合并 |
| [li20240713/EQReply #6](https://github.com/li20240713/EQReply/pull/6) | [长期记忆分层与来源核对](https://github.com/li20240713/EQReply/issues/2)。按会话分层，修复手动重建后旧约定被召回、旧偏好纠正和同批超长事实保留。 | 124 项离线测试通过，另用 181 条虚构消息复验增量、重建和两种检索路径。 | 已合并 |
| [li20240713/EQReply #7](https://github.com/li20240713/EQReply/pull/7) | [联系人独立关系画像](https://github.com/li20240713/EQReply/issues/3)。手动编辑、独立删除，仅由用户明确选用，按应用、会话和群成员核对身份。 | 111 项测试通过，离屏验证窗口和同名联系人，未连接真实微信。 | 已合并 |
| [li20240713/EQReply #8](https://github.com/li20240713/EQReply/pull/8) | [只从确认采用的回复学习偏好](https://github.com/li20240713/EQReply/issues/4)。默认暂停，区分复制、填入和最终确认，按对象和场景统计，可暂停或重置。 | 114 项离线测试通过，与分层记忆和联系人画像合测 145 项通过。检查过落盘内容，未接入真实微信或在线模型。 | 已合并 |
| [shmuelie/environment #56](https://github.com/shmuelie/environment/pull/56) | [修正默认目录属性名拼写（#55）](https://github.com/shmuelie/environment/issues/55)。修复 PATH 中存在多份 pwsh 时的弹窗启动问题。 | PowerShell 7.7 和 Windows PowerShell 5.1 实测通过，[3 项 CI 检查](https://github.com/shmuelie/environment/actions/runs/52675946257)通过。 | 已合并 |
| [li20240713/EQReply #5](https://github.com/li20240713/EQReply/pull/5) | 跟进[摘要与约定保留问题](https://github.com/li20240713/EQReply/issues/1)和[长期记忆求助](https://github.com/wanhenger/suanli-xiaxiang/issues/8)。在 V1.4.4 上优先保留未完成的约定，摘要放不下时保留旧进度，允许重试。 | Windows、Python 3.12 下整组 87 项测试通过，其中摘要测试 12 项。只用临时存档与模拟响应，未使用真实聊天或在线模型。 | 已合并 |
| [aprameyak/llm-load-balancer #52](https://github.com/aprameyak/llm-load-balancer/pull/52) | [异常限额导致无法选出服务](https://github.com/aprameyak/llm-load-balancer/issues/50)。校验计数和剩余额度，防止坏数据影响正常服务，保留未设置限额的行为。 | 构建通过，116 项测试通过。Windows 上原有 lint 通配符失效，显式检查 9 个源文件通过。未调用真实模型。 | 已合并 |
| [adeutscher/RedShirt.Example.JobWorker #149](https://github.com/adeutscher/RedShirt.Example.JobWorker/pull/149) | [简化 ActiveMQ 订阅停止机制（#109）](https://github.com/adeutscher/RedShirt.Example.JobWorker/issues/109)。以 `AddOnStopCallback` 替代常驻后台等待任务。 | 构建与严格模式 Moq 单元测试全部通过；上游维护者已合并。 | 已合并 |
| [adeutscher/RedShirt.Example.JobWorker #150](https://github.com/adeutscher/RedShirt.Example.JobWorker/pull/150) | [简化 RabbitMQ 订阅停止机制（#110）](https://github.com/adeutscher/RedShirt.Example.JobWorker/issues/110)。在停止回调中通过后台任务执行器安全取消异步消费者。 | 构建与严格模式 Moq 单元测试全部通过；上游维护者已合并。 | 已合并 |
| [dailydevops/extensions.hosting.winforms #829](https://github.com/dailydevops/extensions.hosting.winforms/pull/829) | [修复宿主上下文集成测试偶发失败（#738）](https://github.com/dailydevops/extensions.hosting.winforms/issues/738)。同步等待线程上下文初始化并改用线程级退出事件与带超时等待。 | 编译与仓库 CI 集成检查通过（本地未直接弹窗运行桌面宿主）；上游维护者已合并。 | 已合并 |
| [DonSchenck/netcorever #6](https://github.com/DonSchenck/netcorever/pull/6) | [默认支持多语言 .NET 项目扫描（#1）](https://github.com/DonSchenck/netcorever/issues/1)。未传入扩展名过滤时默认同时扫描 `.csproj`、`.fsproj` 与 `.vbproj`。 | 本地命令行多项目目录扫描验证通过；上游维护者已合并。 | 已合并 |
| [instantiator/presence #60](https://github.com/instantiator/presence/pull/60) | [消除社交平台工厂硬编码分支（#15）](https://github.com/instantiator/presence/issues/15)。改用缓存程序集反射自动发现平台实现并公开 `SupportedNetworks`。 | 解决方案构建与两套工厂单测全部通过；上游维护者已合并。 | 已合并 |
| [Serg-Norseman/GKCommunicator #4](https://github.com/Serg-Norseman/GKCommunicator/pull/4) | [Linux 系统级安装写入只读目录报错（#3）](https://github.com/Serg-Norseman/GKCommunicator/issues/3)。在 Linux 下将应用数据路径统一解析至 `~/.config/gedkeeper/appdata/`。 | 本地构建与跨平台路径逻辑单测通过；上游维护者已合并致谢。 | 已合并 |
| [shmuelie/environment #57](https://github.com/shmuelie/environment/pull/57) | [Windows PowerShell 5.1 下状态栏误显 `git: ?`（#54）](https://github.com/shmuelie/environment/issues/54)。在 Git 调用函数内局部隔离 `$ErrorActionPreference`，避免原生命令 `stderr` 触发终止异常。 | Windows PowerShell 5.1 本地实测与 Pester 单测通过；上游维护者已合并。 | 已合并 |
| [tandoku/tandoku #30](https://github.com/tandoku/tandoku/pull/30) | [字幕时间轴对齐器性能退化（#6）](https://github.com/tandoku/tandoku/issues/6)。候选搜索耗尽后推进索引起点并在超出源区间后提前终止，消除重复全量扫描。 | `.NET` 构建与新增 4 组边界单测通过；上游维护者已审核合并。 | 已合并 |
| [Vasar007/Acolyte.NET #477](https://github.com/Vasar007/Acolyte.NET/pull/477) | [拦截惰性容器初始化期重入重置（#290）](https://github.com/Vasar007/Acolyte.NET/issues/290)。在 `ResetableLazy<T>` 工厂回调执行期间拒绝 `Reset()` 等重入修改并抛出 `InvalidOperationException`。 | `.NET 10.0` 构建与 28 项并发及边界单测通过；上游维护者已合并。 | 已合并 |
| [yuta-yoshinaga/ReversiAspDotNetCore #66](https://github.com/yuta-yoshinaga/ReversiAspDotNetCore/pull/66) | [镜像摘要固定后版本校验钩子失配（#59）](https://github.com/yuta-yoshinaga/ReversiAspDotNetCore/issues/59)。兼容 `@sha256` 镜像行的正则校验与幂等替换。 | 本地脚本双次幂等测试与仓库 Hook Tests 检查通过；上游维护者已合并。 | 已合并 |

## 开放

其中 MSBuild.Version.Target #42 已获批准，仍待上游合并，计入开放。

### 功能与兼容性 · 14 份

| 上游 PR | 原问题与改动 | 本地验证与限制 | 进度 |
| --- | --- | --- | --- |
| [m668689/zhizhi #1](https://github.com/m668689/zhizhi/pull/1) | [算力下乡 #12 的五空间镜头交接](https://github.com/wanhenger/suanli-xiaxiang/issues/12)。提供两页镜头与素材表、版本与收件检查、周更和 12 项验收单，复测第一集遮挡。[首轮答复](https://github.com/wanhenger/suanli-xiaxiang/issues/12#issuecomment-8210262560)和[七项跟进](https://github.com/wanhenger/suanli-xiaxiang/issues/16#issuecomment-8210927666)。 | 24 项离线测试通过，另跑 17 步模拟交接。复测公开成片 4,323 帧。未接入私有空间，未代为发布。 | 开放 |
| [NexusTools/node-nhp #11](https://github.com/NexusTools/node-nhp/pull/11) | [Express 找不到模板引擎](https://github.com/NexusTools/node-nhp/issues/3)。补上包级 `__express` 入口，成功或出错都释放文件监听器。 | 29 项测试通过，另用 Express 5 验证自动发现、并发渲染和报错后重试。 | 开放 |
| [DJTommek/pldr-gallery #172](https://github.com/DJTommek/pldr-gallery/pull/172) | [为图库增加 Docker 健康检查](https://github.com/DJTommek/pldr-gallery/issues/30)。默认检查服务响应，公开目录可选检查读取权限。 | 26 项测试通过，本地验证 HTTP 和 HTTPS，未运行 Docker 镜像或数据库集成测试。 | 开放 |
| [jonross/kugl #155](https://github.com/jonross/kugl/pull/155) | [支持 TOML 资源](https://github.com/jonross/kugl/issues/110)。可读取单个文件或整个目录，格式错误时指出文件名。 | 4 项新增测试由失败转为通过，未单独在 Python 3.9、3.10 运行。 | 开放 |
| [Iamsdt/snowflakekit #60](https://github.com/Iamsdt/snowflakekit/pull/60) | [为工作节点编号变动提供通知](https://github.com/Iamsdt/snowflakekit/issues/48)。首次取得或重新取得时记录日志并触发可选回调，普通续租保持安静。 | 运行时测试 369 项通过、18 项跳过。完整测试中 Redis 的 1 毫秒过期用例在原版和改动版均偶发失败。 | 开放 |
| [cdli-gh/jtf-lib #27](https://github.com/cdli-gh/jtf-lib/pull/27) | [提供浏览器版 JTF 解析库](https://github.com/cdli-gh/jtf-lib/issues/15)。增加独立构建命令，限制解析器对页面全局变量的写入，保留 Node 入口。 | 15 项测试通过。离线 Chrome 的 4 条转写和 1 份文档与 Node 结果一致。未验证远程导入器，原有单字符转换错误已另行说明。 | 开放 |
| [OpenVoiceOS/ovos-stt-plugin-whisper #26](https://github.com/OpenVoiceOS/ovos-stt-plugin-whisper/pull/26) | [Whisper 拒绝四种语言标签](https://github.com/OpenVoiceOS/ovos-stt-plugin-whisper/issues/23)。支持 `he`、`jv`、`fil` 和 `nb`，保留旧代码和自动检测。 | 16 种传参及配置组合通过，核对原有 99 个代码，文档检查与构建通过。使用模拟推理管道，未验证真实转录。 | 开放 |
| [andrey-aka-skif/AndreyAkaSkif.ServiceDefaults #152](https://github.com/andrey-aka-skif/AndreyAkaSkif.ServiceDefaults/pull/152) | [提供严格 JSON 数值模式扩展（#135）](https://github.com/andrey-aka-skif/AndreyAkaSkif.ServiceDefaults/issues/135)。新增 `AddStrictJsonNumbers` 同步配置 Minimal API 与 MVC 并消除 OpenAPI 联合类型。 | 301 项 xUnit 测试、OpenAPI 规范校验与 DocFX 文档构建通过。 | 开放 |
| [Arbeidstilsynet/dotnet-common #297](https://github.com/Arbeidstilsynet/dotnet-common/pull/297) | [GeoNorge 客户端公开邻近点查询与坐标系参数（#94）](https://github.com/Arbeidstilsynet/dotnet-common/issues/94)。暴露 `GET /punkt` 接口并独立支持 `Koordsys` 与 `Utkoordsys`。 | 58 项单元测试与 ArchUnit 架构规则测试全部通过。 | 开放 |
| [Consolonia/Consolonia.Modal #19](https://github.com/Consolonia/Consolonia.Modal/pull/19) | [支持模态对话框关闭时携带返回值（#4）](https://github.com/Consolonia/Consolonia.Modal/issues/4)。新增 `CloseModal(object)` 与泛型 `ShowModalAsync<TResult>`，`Escape` 取消时返回默认值。 | Release 零警告构建及纯无界面字符缓冲区引用/值类型返回测试通过。 | 开放 |
| [K-Wojciechowski/FeedFilter #8](https://github.com/K-Wojciechowski/FeedFilter/pull/8) | [健康检查增加外部连通性探测（#7）](https://github.com/K-Wojciechowski/FeedFilter/issues/7)。在 `/_healthcheck` 中探测可配置远程 URL，断网或非成功状态码返回 500。 | 本地注入模拟 `HttpMessageHandler` 覆盖成功、503 与断网异常测试通过。 | 开放 |
| [mubbashir-ahmed/LemonSqueezySharp #16](https://github.com/mubbashir-ahmed/LemonSqueezySharp/pull/16) | [补齐结账界面的试用跳过与细粒度配色选项（#12）](https://github.com/mubbashir-ahmed/LemonSqueezySharp/issues/12)。新增 `SkipTrial` 及 10 项颜色属性并将旧版 `Dark` 标为 `[Obsolete]`。 | `net10.0`、`net48` 与 `net472` 三目标框架各 161 项往返序列化单测零警告通过。 | 开放 |
| [signature-opensource/CK-MQTT #39](https://github.com/signature-opensource/CK-MQTT/pull/39) | [构建器返回类型无法直接订阅 `OnMessage`（#38）](https://github.com/signature-opensource/CK-MQTT/issues/38)。将 `MQTTClientBuilder.Build()` 返回类型调整为 `MQTTClientAgent`。 | 编译与新增工厂类型契约单元测试通过。 | 开放 |
| [Tuasco/router-quack #67](https://github.com/Tuasco/router-quack/pull/67) | [支持为路由器配置自定义 `hostname`（#3）](https://github.com/Tuasco/router-quack/issues/3)。在 YAML 与核心模型中新增可选 `Hostname`，输出配置时优先采用并保留原名做拓扑关联。 | 157 项 TUnit 单元测试全部通过。 | 开放 |

### 缺陷修复与性能 · 18 份

| 上游 PR | 原问题与改动 | 本地验证与限制 | 进度 |
| --- | --- | --- | --- |
| [neul-labs/memorg #102](https://github.com/neul-labs/memorg/pull/102) | [批量导入向量时重复保存索引](https://github.com/neul-labs/memorg/issues/65)。一次事务写入整批向量，只保存一次索引，覆盖更新、重复编号和失败回滚。 | 170 项测试通过，实测 1000 条向量并核对重开后的检索。已构建并检查源码包，Windows 阻止了单独回读 wheel。 | 开放 |
| [codemonkey-uk/local_time #28](https://github.com/codemonkey-uk/local_time/pull/28) | [选区失效时的时间提示框异常](https://github.com/codemonkey-uk/local_time/issues/26)。选区不存在时隐藏提示框，避免读取空对象的 isCollapsed。仅关联原问题，未请求自动关闭。 | 9 项测试通过。在 Chrome 移除 iframe 后手动调用原回调可复现异常，修复后正常隐藏。未复现 CSS 警告或扩展停用。 | 开放 |
| [democritus-project/d8s-json #50](https://github.com/democritus-project/d8s-json/pull/50) | [键名含冒号时，搜索结果会截断或误匹配](https://github.com/democritus-project/d8s-json/issues/5)。改为遍历对象和数组，保留完整路径。 | 3 项新增测试先复现问题，修复后全部 16 项测试通过。 | 开放 |
| [jonastirona/ao5 #11](https://github.com/jonastirona/ao5/pull/11) | [为计时格式补测试](https://github.com/jonastirona/ao5/issues/3)，修复分析页四舍五入后出现 `1:60.00` 的问题，正确显示为 `2:00.00`。 | 18 项测试通过，未构建完整工作区。[Vercel 预览部署需项目方授权](https://github.com/jonastirona/ao5/pull/11#issuecomment-8205517754)。 | 开放 |
| [neogentrics/AutoDownloader #54](https://github.com/neogentrics/AutoDownloader/pull/54) | [限制持续增长的日志队列](https://github.com/neogentrics/AutoDownloader/issues/45)。内存只保留最近 2,048 条，订阅和文件导出仍保留完整记录。 | Release 构建和 448 项测试通过，另验证并发写入和清空队列。 | 开放 |
| [Arnab-Developer/LogicAppHealthCheck #8](https://github.com/Arnab-Developer/LogicAppHealthCheck/pull/8) | [全新会话导入模块报类型缺失（#1）](https://github.com/Arnab-Developer/LogicAppHealthCheck/issues/1)。移除模块解析期对 `Az.LogicApp` CLR 类型的强约束。 | 无 `Az.LogicApp` 环境下全新 PowerShell 会话导入与单测通过。 | 开放 |
| [beakersoft/santatracker.net #41](https://github.com/beakersoft/santatracker.net/pull/41) | [圣诞节过后倒计时未滚动至下一年（#37）](https://github.com/beakersoft/santatracker.net/issues/37)。自 UTC 12 月 26 日起及跨元旦自动推算下一年度出发时间。 | 全解决方案构建与跨年时间边界单测通过。 | 开放 |
| [BryanApellanes/bam.console #19](https://github.com/BryanApellanes/bam.console/pull/19) | [命令执行错误未输出到标准错误流（#17）](https://github.com/BryanApellanes/bam.console/issues/17)。新增 `StandardErrorConsoleLogger` 将失败命令与异常统一导向 `stderr`。 | 标准输出与标准错误流隔离单元测试通过。 | 开放 |
| [BryanApellanes/bam.data.schema #18](https://github.com/BryanApellanes/bam.data.schema/pull/18) | [SQLite 表名含单引号导致元数据提取失败或注入（#13）](https://github.com/BryanApellanes/bam.data.schema/issues/13)。对 `PRAGMA table_info` 表名按 SQL 字面量转义单引号。 | 真实内存与临时 SQLite 库含单引号表名提取测试通过。 | 开放 |
| [dsccommunity/DscResource.Base #76](https://github.com/dsccommunity/DscResource.Base/pull/76) | [资源应不存在时的属性比对（#69）](https://github.com/dsccommunity/DscResource.Base/issues/69)。默认只比对存在性，显式排除 `_exist` 时继续检查其他属性。 | PowerShell 7.7 下 118 项单测、45 项集成测试通过。5.1 下 40 项集成测试通过，5 项仅限 Core。额外单测在新旧两版均有 17 处模拟类初始化失败。 | 开放 |
| [Garados007/MaxLib.WebServer #77](https://github.com/Garados007/MaxLib.WebServer/pull/77) | [`multipart/form-data` 参数大小写敏感导致解析失败（#37）](https://github.com/Garados007/MaxLib.WebServer/issues/37)。按 RFC 规范对 `boundary` 参数名和 `form-data` 标识做大小写不敏感匹配并保留分隔符原值。 | `.NET 8`（449 项）与 `.NET 10`（450 项）单元测试全部通过。 | 开放 |
| [Garados007/MaxLib.WebServer #78](https://github.com/Garados007/MaxLib.WebServer/pull/78) | [`Environment.TickCount` 溢出回绕导致连接超时误判（#27）](https://github.com/Garados007/MaxLib.WebServer/issues/27)。改用抗溢出的有符号差值比较计算空闲毫秒数。 | `.NET 8`（452 项）与 `.NET 10`（453 项）含回绕边界单测全部通过。 | 开放 |
| [Garados007/MaxLib.WebServer #80](https://github.com/Garados007/MaxLib.WebServer/pull/80) | [`HttpPost` 释放时数据层抛错导致底层流泄漏（#32）](https://github.com/Garados007/MaxLib.WebServer/issues/32)。在同步与异步 `Dispose` 中增加 `try/finally` 确保 `ContentStream` 始终释放。 | `.NET 8`（451 项）与 `.NET 10`（452 项）单元测试全部通过。 | 开放 |
| [jiangbingo/reservation #2](https://github.com/jiangbingo/reservation/pull/2) | [CLI 的 `-s` 参数冲突导致状态查询分支不可达（#1）](https://github.com/jiangbingo/reservation/issues/1)。保留 `-s`/`--single` 创建单次任务，拆出 `-S`/`--status` 查询状态，清理未实现的 `create` 选项并统一 `argparse` 帮助输出。 | 9 项无网络 Mock 分派单元测试通过，AST 静态检查确认兼容 Python 2.7 与 Python 3；未连接真实业务接口。 | 开放 |
| [signature-opensource/CK-MQTT #41](https://github.com/signature-opensource/CK-MQTT/pull/41) | [跨 MQTT 协议版本重连时重置会话存储（#21）](https://github.com/signature-opensource/CK-MQTT/issues/21)。记录存储协议级别并在协议切换重连时自动清空旧状态。 | 客户端与服务端协议切换重连单元测试全部通过。 | 开放 |
| [STARIONGROUP/Kalliope #107](https://github.com/STARIONGROUP/Kalliope/pull/107) | [模型同步时未保持引用列表顺序（#89）](https://github.com/STARIONGROUP/Kalliope/issues/89)。更新 Liquid 代码生成模板按 DTO 索引原地对齐列表顺序并重生成扩展类。 | 全套 761 项模型双向同步与乱序重排测试全部通过。 | 开放 |
| [ThreeMammals/Ocelot.Discovery.Consul #5](https://github.com/ThreeMammals/Ocelot.Discovery.Consul/pull/5) | [消除 `PollConsul` 同步锁阻塞异步调用（#4）](https://github.com/ThreeMammals/Ocelot.Discovery.Consul/issues/4)。改为非阻塞冷启动共享刷新与后台轮询更新。 | 构建及受限双线程线程池 200 并发压测通过，未连接外部真实 Consul 集群。 | 开放 |
| [Tuasco/router-quack #69](https://github.com/Tuasco/router-quack/pull/69) | [不同客户 VRF Route-Target 编号相互串号递增（#61）](https://github.com/Tuasco/router-quack/issues/61)。按客户 CE ASN 独立重置起始序号为 `{ceASN}:100`。 | 新增单 PE 与多 PE 多客户场景测试，155 项 TUnit 测试通过。 | 开放 |

**算力下乡复核** · 对照 [ao5 本次提交的计时函数](https://github.com/joren1666-dev/ao5/blob/ff872d1ead78f5ca3424e94795766083b2167d61/apps/web/src/lib/formatTime.ts)，从 0 到 600,000 毫秒逐一核对。按整毫秒加 5 后截取到百分之一秒，再拆分分钟与秒，600,001 个结果全部一致。此项复核仅覆盖格式化函数。

### 交互、语言与无障碍 · 9 份

| 上游 PR | 原问题与改动 | 本地验证与限制 | 进度 |
| --- | --- | --- | --- |
| [DJTommek/pldr-gallery #173](https://github.com/DJTommek/pldr-gallery/pull/173) | [加载图库时显示忙碌光标](https://github.com/DJTommek/pldr-gallery/issues/113)，避免重叠请求、取消或出错后光标状态不对。 | 22 项测试通过，在 Chrome 离线模拟请求和媒体事件，未连接真实图库数据库。 | 开放 |
| [jonross/kugl #156](https://github.com/jonross/kugl/pull/156) | [让缓存时长提示更易读](https://github.com/jonross/kugl/issues/116)，例如把 70 秒显示为 `1m10s`。 | 76 项相关测试通过，使用本地缓存和模拟时钟，未连接 Kubernetes 集群。 | 开放 |
| [shubhamk0205/Hint-Hub #54](https://github.com/shubhamk0205/Hint-Hub/pull/54) | [让键盘用户也能选择经验等级](https://github.com/shubhamk0205/Hint-Hub/issues/26)。原来焦点只停在关闭按钮，现在三个选项都可操作。 | 构建通过。Chrome 模拟登录和聊天服务，三个选项的回车、空格和鼠标操作共 9 项通过。 | 开放 |
| [beakersoft/santatracker.net #42](https://github.com/beakersoft/santatracker.net/pull/42) | [新增德语、韩语与荷兰语翻译（#39）](https://github.com/beakersoft/santatracker.net/issues/39)。补齐三语种本地化 JSON、注册中性语言文化并新增资源键一致性单测。 | 构建与多语言键值完整性单元测试全部通过。 | 开放 |
| [charliefoxtwo/DCS-BIOS-Communicator #7](https://github.com/charliefoxtwo/DCS-BIOS-Communicator/pull/7) | [未找到配置文件时缺少告警提示（#5）](https://github.com/charliefoxtwo/DCS-BIOS-Communicator/issues/5)。在配置路径为空、目录缺失或无有效飞机配置时记录含完整路径的 Warning 日志。 | 全套 30 项 NUnit 单元测试通过。 | 开放 |
| [David-Martel/CargoTools #79](https://github.com/David-Martel/CargoTools/pull/79) | [完善磁盘空间守卫结构化输出与卷识别（#43）](https://github.com/David-Martel/CargoTools/issues/43)。补齐 `--llm` 模式 NDJSON 决策事件，统一本地路径与回环 UNC 卷序列号比对。 | 本地 Pester 磁盘空间守卫单元测试全部通过。 | 开放 |
| [jaapbrasser/PwshWeb #22](https://github.com/jaapbrasser/PwshWeb/pull/22) | [定制服务对象的默认表格显示格式（#19）](https://github.com/jaapbrasser/PwshWeb/issues/19)。新增 `PwshWeb.Format.ps1xml` 并在模块清单注册，隐藏冗长的 `HttpListener` 原始字段。 | 模块清单校验与默认格式化输出测试通过。 | 开放 |
| [ricardoboss/Blism #8](https://github.com/ricardoboss/Blism/pull/8) | [新增 JSON 语法高亮支持（#1）](https://github.com/ricardoboss/Blism/issues/1)。实现 JSON 词法分析器、样式映射器及 Blazor/WPF 组件封装。 | 核心词法与无界面 bUnit/NUnit 组件测试全部通过，未运行桌面 WPF 示例窗口。 | 开放 |
| [Tuasco/router-quack #66](https://github.com/Tuasco/router-quack/pull/66) | [GNS3 项目不存在时报错信息不明确（#49）](https://github.com/Tuasco/router-quack/issues/49)。反序列化前先检查 HTTP 状态码，并在未找到项目时列出可用项目清单。 | 157 项 TUnit 单元测试全部通过。 | 开放 |

### 构建与发布 · 12 份

| 上游 PR | 原问题与改动 | 本地验证与限制 | 进度 |
| --- | --- | --- | --- |
| [guibranco/MSBuild.Version.Target #42](https://github.com/guibranco/MSBuild.Version.Target/pull/42) | [支持整个解决方案共用单个 `Version.txt`（#12）](https://github.com/guibranco/MSBuild.Version.Target/issues/12)。串行化 `/m` 多进程并行构建原子递增，兼容混合配置与 SDK 风格项目程序集版本注入。 | `.NET Framework MSBuild` 与 `dotnet build` 双任务工厂并行构建测试通过，AppVeyor、Codacy、SonarCloud 与 Sourcery 复审通过。 | 开放 |
| [BryanApellanes/bam.data.schema #19](https://github.com/BryanApellanes/bam.data.schema/pull/19) | [代码生成模板缺少标准生成头注释（#16）](https://github.com/BryanApellanes/bam.data.schema/issues/16)。为 `Collection.tmpl` 与 `ColumnsClass.tmpl` 补齐统一文件头。 | 模板文件与渲染输出校验单测通过。 | 开放 |
| [fscpscollaborative/fscps.gh #5](https://github.com/fscpscollaborative/fscps.gh/pull/5) | [仓库首次发版无历史 Release 时脚本报错（#4）](https://github.com/fscpscollaborative/fscps.gh/issues/4)。在 `StrictMode 2.0` 下对空 `$latestRelease` 做安全判空保护。 | Pester 单元测试覆盖首次发版与后续发版场景通过。 | 开放 |
| [fscpscollaborative/fscps.gh #6](https://github.com/fscpscollaborative/fscps.gh/pull/6) | [支持配置自定义区域 LCS API 地址（#3）](https://github.com/fscpscollaborative/fscps.gh/issues/3)。新增 `lcs_api_uri` 输入、`settingsJson` 回退与裸域名规范化。 | Pester 单元测试覆盖多区域域名与回退优先级通过。 | 开放 |
| [hazeliscoding/quickbase-net #24](https://github.com/hazeliscoding/quickbase-net/pull/24) | [移除冗余的 `Microsoft.AspNet.WebApi.Client` 包依赖（#19）](https://github.com/hazeliscoding/quickbase-net/issues/19)。清理未使用依赖并为 `net48` 条件添加框架级 `System.Net.Http` 引用。 | `netstandard2.0`/`2.1`、`net5.0`/`6.0` 与 `net48` 五目标框架编译及 8 项单测通过。 | 开放 |
| [joealessi/Empire #55](https://github.com/joealessi/Empire/pull/55) | [新增 Windows 自动编译与自检工作流（#23）](https://github.com/joealessi/Empire/issues/23)。配置 GitHub Actions 在 `windows-latest` 执行构建、等待 `--self-test` 并上传日志产物。 | 工作流 YAML 结构与命令参数本地核验通过，待上游触发 Actions。 | 开放 |
| [Tuasco/router-quack #68](https://github.com/Tuasco/router-quack/pull/68) | [为工作流任务显式声明最小权限（#1）](https://github.com/Tuasco/router-quack/issues/1)。在 `release.yaml` 的 `test` 与 `check-props` 任务中添加 `permissions: contents: read`。 | 工作流配置核验与本地全量测试通过。 | 开放 |
| [webmd-health-services/Prism #37](https://github.com/webmd-health-services/Prism/pull/37) | [预发布模块版本号排序错误（#27）](https://github.com/webmd-health-services/Prism/issues/27)。实现自然数值预发布标签排序，使 `rc10` 正确高于 `rc9`。 | 本地 Pester 排序单测与仓库 CI 检查通过。 | 开放 |
| [zerofailed/ZeroFailed.Build.Python #20](https://github.com/zerofailed/ZeroFailed.Build.Python/pull/20) | [`RunFlake8` 硬编码目录且多参数未拆分（#10）](https://github.com/zerofailed/ZeroFailed.Build.Python/issues/10)。改为读取 `$PythonSourceDirectory` 并按空白展开参数数组。 | PowerShell 构建任务参数传递单元测试通过。 | 开放 |
| [zerofailed/ZeroFailed.Build.Python #21](https://github.com/zerofailed/ZeroFailed.Build.Python/pull/21) | [空覆盖率过滤参数导致覆盖率归零（#11）](https://github.com/zerofailed/ZeroFailed.Build.Python/issues/11)。仅在 `$CoverageOmit`/`$CoverageInclude` 非空时附加对应参数。 | 本地函数参数组合单测通过。 | 开放 |
| [zerofailed/ZeroFailed.Build.Python #22](https://github.com/zerofailed/ZeroFailed.Build.Python/pull/22) | [模块清单通配符误导出私有函数（#12）](https://github.com/zerofailed/ZeroFailed.Build.Python/issues/12)。显式固定 `FunctionsToExport` 公开函数列表并置空导出变量。 | `Test-ModuleManifest` 与模块导入导出符号校验通过。 | 开放 |
| [zerofailed/ZeroFailed.Build.Python #23](https://github.com/zerofailed/ZeroFailed.Build.Python/pull/23) | [打包任务局部变量遮蔽同名构建属性（#13）](https://github.com/zerofailed/ZeroFailed.Build.Python/issues/13)。改用独立局部变量名 `$_preReleaseTag`。 | PowerShell AST 与任务作用域回归校验通过。 | 开放 |

### 测试与文档 · 6 份

| 上游 PR | 原问题与改动 | 本地验证与限制 | 进度 |
| --- | --- | --- | --- |
| [chinjon/nyc-events #49](https://github.com/chinjon/nyc-events/pull/49) | [检查首页及两个开放数据接口](https://github.com/chinjon/nyc-events/issues/4)。增加 Playwright 测试，检查更新时间、活动卡片和合法空列表，接口测试复用应用的实际查询。 | 本地 Astro 与真实接口 3 项通过，另验 5 个模拟页面。类型检查和构建通过。当前环境访问部署首页返回 Cloudflare 403。 | 开放 |
| [beakersoft/santatracker.net #43](https://github.com/beakersoft/santatracker.net/pull/43) | [补充 WebApi 控制器与宿主健康检查测试（#5）](https://github.com/beakersoft/santatracker.net/issues/5)。新增控制器单测及基于内存 `TestServer` 的 `/health` 与本地化接口集成测试。 | 全解决方案 26 项无界面测试零警告通过。 | 开放 |
| [joealessi/Empire #54](https://github.com/joealessi/Empire/pull/54) | [增加经典兵种贴图完整性自检（#21）](https://github.com/joealessi/Empire/issues/21)。在引擎自检中反射校验普通与老兵贴图并补齐遗漏的 `Veteran/Miner.png`。 | Release 编译与静态资源核验通过，未在宿主机弹出桌面窗口。 | 开放 |
| [mubbashir-ahmed/LemonSqueezySharp #15](https://github.com/mubbashir-ahmed/LemonSqueezySharp/pull/15) | [补充预 1.0 版本变更日志（#3）](https://github.com/mubbashir-ahmed/LemonSqueezySharp/issues/3)。按 Keep a Changelog 规范编写 `CHANGELOG.md` 并更新贡献指南说明。 | 文档链接核验与全套单元测试通过。 | 开放 |
| [signature-opensource/CK-MQTT #40](https://github.com/signature-opensource/CK-MQTT/pull/40) | [MQTT UTF-8 字符串编码与禁用码点校验（#28）](https://github.com/signature-opensource/CK-MQTT/issues/28)。修正多字节字符长度前缀，补齐代理对、控制字符与非字符校验。 | 报文读写与 RFC 边界码点单元测试全部通过。 | 开放 |
| [standardbeagle/BifrostQL #237](https://github.com/standardbeagle/BifrostQL/pull/237) | [突发通知合并测试存在异步计数竞态（#176）](https://github.com/standardbeagle/BifrostQL/issues/176)。等待全部通知批次处理完成后再断言确定性的重载次数。 | 本地连续运行 50 轮回归测试全部零波动通过。 | 开放 |

## 关闭未采纳

以下提交均已由上游关闭，未合并。保留原问题和维护者说明，单列于此，不计入采纳数。

| 上游 PR | 原问题与改动 | 关闭原因 | 进度 |
| --- | --- | --- | --- |
| [blokyk/starkid #66](https://github.com/blokyk/starkid/pull/66) | [原问题 #41](https://github.com/blokyk/starkid/issues/41)。处理可重复选项触发的 C# 可空性警告。 | [维护者反馈](https://github.com/blokyk/starkid/pull/66#issuecomment-8185608051)。维护者说明项目不接受大语言模型辅助的贡献。 | 关闭未采纳 |
| [motowilliams/bolt #228](https://github.com/motowilliams/bolt/pull/228) | [原问题 #225](https://github.com/motowilliams/bolt/issues/225)。限定下载脚本的目标目录，排除同名前缀的相邻目录。 | [维护者反馈](https://github.com/motowilliams/bolt/pull/228#issuecomment-8190589512)。未按流程先在 Issue 留言认领。 | 关闭未采纳 |
| [motowilliams/bolt #229](https://github.com/motowilliams/bolt/pull/229) | [原问题 #226](https://github.com/motowilliams/bolt/issues/226)。让任务补全遵守项目目录范围。 | [维护者反馈](https://github.com/motowilliams/bolt/pull/229#issuecomment-8190591805)。未按流程先在 Issue 留言认领。 | 关闭未采纳 |
| [motowilliams/bolt #230](https://github.com/motowilliams/bolt/pull/230) | [原问题 #213](https://github.com/motowilliams/bolt/issues/213)。发现任务时跳过以点或下划线开头的辅助目录。 | [维护者反馈](https://github.com/motowilliams/bolt/pull/230#issuecomment-8190594118)。未先认领，且上游已暂停这项设计。 | 关闭未采纳 |

## 其他协作

### 经 Issue 交付的补丁 · 1 份

| 公开记录 | 改动 | 验证与进度 |
| --- | --- | --- |
| [aktin/p21-script #11](https://github.com/aktin/p21-script/issues/11) · [交付留言](https://github.com/aktin/p21-script/issues/11#issuecomment-8205393776) · [补丁 40e53ea](https://github.com/joren1666-dev/p21-script/commit/40e53ea46f04380ed8cc827f06c2adf5fd07a286) | 按 CSV 文件识别 UTF-8、UTF-16 或 UTF-32 字节序标记。无标记时默认使用 UTF-8，也可为旧文件指定编码。 | 用模拟数据验证，按模块分进程执行的 110 项单元测试通过。单进程运行仍有原版的 4 项测试隔离错误。已交付，待反馈，单独记录。 |

### 问题复现与兼容性验证 · 2 项

这两项通过上游 Issue 反馈，单独记录，不计入 PR 或补丁数量。

| 公开记录 | 复现与验证 | 结果与限制 |
| --- | --- | --- |
| [nicfv/npm #120](https://github.com/nicfv/npm/issues/120#issuecomment-8206010571) | 核对 `viridis` 的 npm 发布包。1.4.2 的入口仍使用 `require()`，1.5.0 已提供原生 ESM 导出。 | 在 Node.js 24.24.0 上成功导入 1.7.2。使用 esbuild 0.25.12 打包时，19 个输入均为 ESM，无警告。未运行提问者的 Angular 应用。 |
| [AthennaIO/Common #187](https://github.com/AthennaIO/Common/issues/187#issuecomment-8205442516) | 在 Windows 上比对导出路径和文件名，确认两处大小写不符。只改大小写后，在新进程中先导入 `helpers/exception` 仍会触发初始化错误。 | 本地调整初始化顺序后，两个子路径均能在独立的 Node.js 24 进程中导入。已向维护者反馈，等待确认后再提 PR，未在 Linux 上复测。 |

另在 [TempoBench #65](https://github.com/djeada/TempoBench/issues/65#issuecomment-8205957364) 提出统计方案建议。尚未提交实现，按登记说明仅保留讨论链接，不计入上述数量。

[补充进展](https://github.com/wanhenger/suanli-xiaxiang/issues/3) · [返回首页](../README.md)

<!-- registration:start -->
## 自动收录的登记

[登记帖 #3](https://github.com/wanhenger/suanli-xiaxiang/issues/3)

| 上游 PR | 进度 |
| --- | --- |
| [cnzzzzz66-bot/workbench3 #1](https://github.com/cnzzzzz66-bot/workbench3/pull/1) | 已合并 · [求助 #26](https://github.com/wanhenger/suanli-xiaxiang/issues/26#issuecomment-8225533883) |
| [cnzzzzz66-bot/workbench3 #2](https://github.com/cnzzzzz66-bot/workbench3/pull/2) | 已合并 · [求助 #26](https://github.com/wanhenger/suanli-xiaxiang/issues/26#issuecomment-8226038169) |
| [dkren821/thermoelectric-workbench #1](https://github.com/dkren821/thermoelectric-workbench/pull/1) | 关闭未采纳 · [求助 #25](https://github.com/wanhenger/suanli-xiaxiang/issues/25#issuecomment-8223885536) |
<!-- registration:end -->
