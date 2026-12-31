# pingan-hub

[GitHub · pingan-hub](https://github.com/pingan-hub) · [志愿者荣誉墙](../志愿者荣誉墙.md) · [贡献汇总](../贡献成果汇总.md#prs-pingan-hub)

<!-- totals:start -->
> [最新进度](../贡献成果汇总.md#prs-pingan-hub) · 2 份上游 PR · 1 份已合并 · 1 份开放
<!-- totals:end -->

## 让临界值和判定结果对得上

[热电研究台的复测记录](https://github.com/wanhenger/suanli-xiaxiang/issues/25#issuecomment-8227438058)从三个读数开始。首尾相差 0.2，恰好等于容差，程序却判定未通过。pingan-hub 用独立的例子复现了浮点数比较的偏差，提交修正和回归测试。上游已合并这项修复。

## 检查差异备份中的文件类型变化

[BackupX 的复测记录](https://github.com/wanhenger/suanli-xiaxiang/issues/1#issuecomment-8227994024)覆盖同一条路径在文件和目录之间切换、保护非空目录、选择性恢复与多次差异备份。志愿者提交了修复和测试，并注明 Windows 环境下仍有部分测试未通过。下表跟踪上游处理进度。

<!-- registration:start -->
## 自动收录的登记

| 上游 PR | 进度 |
| --- | --- |
| [Awuqing/BackupX #242](https://github.com/Awuqing/BackupX/pull/242) | 开放 · [求助 #1](https://github.com/wanhenger/suanli-xiaxiang/issues/1#issuecomment-8227994024) |
| [dkren821/thermoelectric-workbench #2](https://github.com/dkren821/thermoelectric-workbench/pull/2) | 已合并 · [求助 #25](https://github.com/wanhenger/suanli-xiaxiang/issues/25#issuecomment-8227438058) |
<!-- registration:end -->
