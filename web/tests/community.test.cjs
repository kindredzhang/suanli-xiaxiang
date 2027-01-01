const test = require("node:test");
const assert = require("node:assert/strict");
const { parseCommunityStats, fetchCommunityStats } = require("../build/tests/community.js");

const headline = "算力下乡已有 **9 位志愿者**。其中 7 位参与了 **12 个上游项目**，向其中 8 个项目提交 **17 份 PR**，已有 **6 份获采纳**。";
const report = `# 其他段落的 **25 份 PR**
<!-- stats:start -->
${headline}另有 [**4 项其他贡献**](#其他贡献)、[**2 项社区建设**](#社区建设)。

| 上游 PR | 已合并 | 手动采纳 | 开放 | 关闭未采纳 |
| ---: | ---: | ---: | ---: | ---: |
| 17 | 5 | 1 | 10 | 1 |
<!-- stats:end -->`;

test("use the report's volunteer and project totals, including manual acceptance", () => {
  assert.deepEqual(parseCommunityStats(report), { people: 9, projects: 12, pulls: 17, accepted: 6 });
});

test("keep a real zero, but omit incomplete or inconsistent statistics", () => {
  assert.equal(parseCommunityStats(report.replace("6 份获采纳", "0 份获采纳"))?.accepted, 0);
  for (const invalid of [
    "", headline, report.replace("<!-- stats:end -->", ""),
    report.replace("**17 份 PR**", "若干份 PR"), report.replace("6 份获采纳", "18 份获采纳"),
  ]) assert.equal(parseCommunityStats(invalid), null);
});

test("read the public report from the main repository even on a fork", async (t) => {
  const fetch = t.mock.method(global, "fetch", async () => new Response(report));
  assert.equal((await fetchCommunityStats())?.projects, 12);
  const [url] = fetch.mock.calls[0].arguments;
  assert.equal(decodeURI(url), "https://raw.githubusercontent.com/wanhenger/suanli-xiaxiang/main/贡献成果汇总.md");
});

test("a timeout, an HTTP error or an unexpected response only omits the statistics", async (t) => {
  const fetch = t.mock.method(global, "fetch", async () => { throw new DOMException("Timeout", "TimeoutError"); });
  assert.equal(await fetchCommunityStats(), null);
  fetch.mock.mockImplementation(async () => new Response(report, { status: 503 }));
  assert.equal(await fetchCommunityStats(), null);
  fetch.mock.mockImplementation(async () => new Response("<html>unavailable</html>"));
  assert.equal(await fetchCommunityStats(), null);
});
