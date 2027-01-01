from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

from scripts import contributions as sync


URL = "https://github.com/Org/Project/pull/12"
KEY = ("org/project", 12)
REPORT = """# Contributions
<!-- stats:start -->
<!-- stats:end -->

## 通过其他方式交付的贡献

| [Ann](志愿者档案/ann.md) | [test](https://github.com/Org/Project/issues/3) | preserved |
| [Ann](志愿者档案/ann.md) | [test](https://github.com/Org/Other/issues/2) | another |

## 上游 PR 进度
<!-- progress:start -->
<!-- progress:end -->

## 活动足迹
historical text
"""
HOME = f"""<!-- stats:start -->
<!-- stats:end -->

| [Project]({URL}) | example | 开放 |
| [Review](https://github.com/Org/Project/issues/3) | see {URL} | 待确认 |
"""


def issue(body=URL, number=3, login="Ann"):
    return {"user": {"login": login}, "number": number, "body": body, "comments": 0}


def live(state="OPEN", author="ann"):
    return {KEY: sync.Pull("Org/Project", 12, author, state)}


class RegistryTests(unittest.TestCase):
    def setUp(self):
        self.r = sync.Registry()

    def profile(self, row, name="ann"):
        with TemporaryDirectory() as tmp:
            path = Path(tmp) / f"{name}.md"
            path.write_text(f"# {name}\n\n| 上游 PR | 说明 |\n| --- | --- |\n{row}\n\n", encoding="utf-8")
            self.r.profile(path)

    def test_issue_edits_author_comments_and_profile_deduplicate(self):
        self.profile(f"| [Original]({URL}) | unrelated {URL}3 |")
        self.r.issue(issue(f"{URL.lower()}/files\n{sync.HOME}/pull/5"), [
            issue(URL + "#comment"), issue(URL + "4", login="other"), issue(URL + "5"),
        ])
        self.assertEqual(self.r.keys(), [KEY, ("org/project", 125)])
        self.r = sync.Registry()
        self.r.issue(issue(URL + "6"), [])
        self.assertEqual(self.r.keys(), [("org/project", 126)])

    def test_label_and_title_fallback_closed_issues_and_pagination(self):
        with TemporaryDirectory() as tmp, patch.object(sync, "api") as api:
            api.side_effect = [
                [[dict(issue(), state="closed", comments=1, labels=[{"name": sync.LABEL}])],
                 [dict(issue(URL + "2"), title="[志愿贡献]", pull_request={}),
                  dict(issue(URL + "3", number=29), title="[志愿贡献] 测试", comments=1),
                  dict(issue(URL + "8", number=32), title="[交流]")]],
                [[], [dict(issue(URL + "1"), issue_url="https://api.github.com/repos/org/x/issues/3"),
                      dict(issue(URL + "4"), issue_url="https://api.github.com/repos/org/x/issues/29"),
                      dict(issue(URL + "6"), issue_url="https://api.github.com/repos/org/x/issues/32")]],
            ]
            self.r.collect(Path(tmp))
        self.assertEqual([n for _, n in self.r.keys()], [12, 121, 123, 124])
        self.assertIn("state=all", api.call_args_list[0].args[0])
        self.assertNotIn("labels=", api.call_args_list[0].args[0])
        self.assertIn("--paginate", api.call_args_list[0].args)
        self.assertIn("/issues/comments?", api.call_args_list[1].args[0])
        self.assertIn("--paginate", api.call_args_list[1].args)

    def test_help_replies_are_scoped_and_author_verified(self):
        thread = issue("### 项目或原 Issue 链接\n\nhttps://github.com/Org/Project#\n### 你卡在哪里？\n")
        self.r.help_replies(thread, [
            dict(issue(URL + " " + URL + "3"), id=42),
            dict(issue(URL), id=46),
            dict(issue(URL, login="Bob"), id=43),
            dict(issue("> " + URL + "7\nhttps://github.com/Org/Other/pull/9"), id=44),
            dict(issue(URL + "4"), id=45, user={"login": "worker", "type": "Bot"}),
        ])
        self.assertEqual([k[1] for k in self.r.keys()], [12, 123])
        out, _ = sync.render(self.r, live("MERGED"), REPORT, HOME)
        self.assertIn("issues/3#issuecomment-42", out["志愿者档案/ann.md"])
        self.assertNotIn("issuecomment-46", out["志愿者档案/ann.md"])
        self.assertNotIn("志愿者档案/bob.md", out)
        self.assertNotIn("bob", out[sync.REPORT])
        self.assertFalse(self.r.review)

    def test_closed_help_replies_deduplicate_and_honor_registration_credit(self):
        help_post = dict(issue("### 项目或原 Issue 链接\nOrg/Project", number=1),
                         title="[求助] 旧需求", comments=1, state="closed")
        for credit in ("匿名甲", "不展示"):
            registry = sync.Registry()
            form = dict(issue(URL + "\n### 希望怎样署名？\n" + credit), title="[志愿贡献]")
            with TemporaryDirectory() as tmp, patch.object(sync, "pages") as pages:
                pages.side_effect = [[help_post, form], [dict(issue(), id=77, issue_url="https://api.github.com/repos/org/x/issues/1")]]
                registry.collect(Path(tmp))
            out, intro = sync.render(registry, live(), REPORT, HOME)
            self.assertIn("1 份 PR", intro)
            if credit == "不展示":
                self.assertNotIn("志愿者档案/ann.md", out)
                self.assertNotIn(URL, out[sync.REPORT])
            else:
                self.assertIn(credit, out[sync.REPORT])
                self.assertEqual(out["志愿者档案/ann.md"].count(URL), 1)

    def test_help_reply_withdrawal_does_not_reuse_generated_proof(self):
        self.r.help_replies(issue("### 项目或原 Issue 链接\nOrg/Project"), [dict(issue(), id=91)])
        out, _ = sync.render(self.r, live(), REPORT, HOME)
        name = "志愿者档案/ann.md"
        with TemporaryDirectory() as tmp:
            p = Path(tmp) / "ann.md"
            p.write_text(out[name], encoding="utf-8")
            fresh = sync.Registry()
            fresh.profile(p)
            after, _ = sync.render(fresh, {}, out[sync.REPORT], HOME)
            self.assertIsNone(after[name])
            self.assertNotIn(URL, after[sync.REPORT])

    def test_wall_follows_new_profiles_without_overwriting_stories(self):
        wall = "# 荣誉墙\n<!-- newcomers:start -->\n<!-- newcomers:end -->\n"
        self.r.issue(issue(), [])
        out, _ = sync.render(self.r, live(), REPORT, HOME, wall)
        first = out[sync.WALL]
        self.assertEqual(first.count("志愿者档案/ann.md"), 1)
        self.assertEqual(sync.honor_wall(first, self.r.people, {"ann"}), first)
        story = "### [Ann](志愿者档案/ann.md)\n手写故事\n"
        new = sync.honor_wall(story + first, self.r.people, {"ann"})
        self.assertEqual(new.count("志愿者档案/ann.md"), 1)
        self.assertIn(story, new)
        self.r.people["ann"].hidden = True
        self.assertNotIn("ann.md", sync.honor_wall(first, self.r.people, {"ann"}))

    def test_live_totals_preserve_historical_notes(self):
        self.profile(f"| {URL} | 最初登记时开放 |\n\n<!-- totals:start -->\n旧状态\n<!-- totals:end -->")
        out, _ = sync.render(self.r, live("MERGED"), REPORT, HOME)
        body = out["志愿者档案/ann.md"]
        self.assertIn("1 份已合并", body)
        self.assertIn("最初登记时开放", body)
        self.assertNotIn("旧状态", body)

    def test_optional_story_and_issue_markers_are_not_authority(self):
        self.r.issue(issue(URL + " <!-- manual-adoption -->\n### 最想分享的一件事\n" + URL + "2"), [])
        self.assertEqual(self.r.keys(), [KEY])
        self.assertFalse(self.r.manual)
        _, total = sync.verify(self.r, live("CLOSED"), {})
        self.assertEqual(total[KEY].state, "CLOSED")

    def test_wrong_author_and_missing_new_pull_wait_for_review(self):
        self.r.issue(issue(f"{URL}\n{URL}3 <!-- coauthor -->"), [])
        _, total = sync.verify(self.r, live(author="other"), {})
        self.assertFalse(total)
        self.assertEqual(len(self.r.review), 2)

    def test_coauthors_count_only_once_globally(self):
        self.r.issue(issue(), [])
        self.profile(f"| {URL} | proof <!-- coauthor --> |", "bob")
        users, total = sync.verify(self.r, live(), {})
        self.assertEqual(set(users), {"ann", "bob"})
        self.assertEqual(len(total), 1)

    def test_manual_adoption_needs_evidence_and_merge_wins(self):
        with self.assertRaises(ValueError):
            self.profile(f"| {URL} | <!-- manual-adoption --> |")
        self.profile(f"| {URL} | {URL}#issuecomment-111 <!-- manual-adoption --> |")
        for upstream, expected in [("CLOSED", "MANUAL"), ("MERGED", "MERGED")]:
            _, total = sync.verify(self.r, live(upstream), {})
            self.assertEqual(total[KEY].state, expected)

    def test_rename_old_and_new_urls(self):
        self.r.issue(issue(URL + "\n" + URL.replace("Org/", "New/")), [])
        pr = sync.Pull("New/Project", 12, "ann", "MERGED")
        _, total = sync.verify(self.r, {KEY: pr, pr.key: pr}, {})
        self.assertEqual(list(total), [pr.key])

    def test_preserve_stories_idempotence_and_project_union(self):
        self.r.issue(issue(), [])
        out, text = sync.render(self.r, live("MERGED"), REPORT, HOME)
        self.assertIn("2 个上游项目", text)
        self.assertIn("1 份获采纳", text)
        self.assertIn("preserved", out[sync.REPORT])
        self.assertIn("historical text", out[sync.REPORT])
        self.assertIn("example | 已合并", out["README.md"])
        self.assertIn("待确认", out["README.md"])
        again, _ = sync.render(self.r, live("MERGED"), out[sync.REPORT], out["README.md"])
        self.assertEqual(out, again)

    def test_not_found_preserves_last_known_then_recovers(self):
        self.r.issue(issue(), [])
        first, _ = sync.render(self.r, live(), REPORT, HOME)
        missing, _ = sync.render(self.r, {}, first[sync.REPORT], HOME)
        self.assertIn("保留上次状态", missing[sync.REPORT])
        self.assertIn("开放（1）", missing[sync.REPORT])
        fresh = sync.Registry()
        fresh.issue(issue(), [])
        final, _ = sync.render(fresh, live("MERGED"), missing[sync.REPORT], HOME)
        self.assertIn("已合并（1）", final[sync.REPORT])
        self.assertNotIn("保留上次状态", final[sync.REPORT])

    def test_credit_privacy_and_untrusted_text(self):
        for credit in ("不展示", "![x](https://example.org) | spam", "_No response_"):
            registry = sync.Registry()
            registry.issue(issue(f"{URL}\r\n### 希望怎样署名？\r\n\r\n{credit}\r\n"), [])
            out, text = sync.render(registry, live(), REPORT, HOME)
            self.assertIn("1 份 PR", text)
            self.assertNotIn(credit, out[sync.REPORT])
            self.assertEqual(URL in out[sync.REPORT], credit != "不展示")

    def test_community_credit_counts_people_without_inflating_upstream_totals(self):
        self.profile("# Website contributor", "bob")
        self.r.issue(issue(), [])
        local = f"[官网]({sync.HOME}/pull/19)"
        report = REPORT + (
            "\n## 社区建设\n\n"
            f"| [Bob](志愿者档案/bob.md) | {local} | Website |\n"
            f"| [Ann](志愿者档案/ann.md) | {local} | Testing |\n"
        )
        out, title = sync.render(self.r, live("MERGED"), report, HOME)
        self.assertIn("2 位志愿者", title)
        self.assertIn("1 位参与了", title)
        self.assertIn("2 个上游项目", title)
        self.assertIn("1 份 PR", title)
        self.assertIn("1 份获采纳", title)
        self.assertIn("1 项社区建设", out[sync.REPORT])
        self.assertIn("[档案](志愿者档案/bob.md)", out[sync.REPORT])
        self.assertNotIn("prs-bob", out[sync.REPORT])
        self.assertIn("贡献成果汇总.md#社区建设", out["README.md"])
        self.assertEqual(sync.last_known(out[sync.REPORT]), {("ann", KEY): live("MERGED")[KEY]})

    def test_no_pr_registration_visible_for_review(self):
        self.r.issue(issue("https://github.com/Org/Project/issues/1"), [])
        self.assertTrue(self.r.review)

    def test_mixed_registration_only_prompts_for_separate_author_evidence(self):
        link = "https://github.com/org/project/issues/3#issuecomment-"
        form = issue(f"{URL} {link}1\n{link}2\n### 最想分享的一件事\n{link}3")
        replies = [issue(f"{link}1\n{link}2\n{link}4\n> {link}5"), issue(link + "6", login="Bob")]
        self.r.issue(form, replies)
        out, _ = sync.render(self.r, live(), REPORT, HOME)
        text = out[sync.REPORT]
        self.assertIn("[登记 #3]", text)
        self.assertIn("2 条非 PR 交付线索", text)
        self.assertIn("2 项其他贡献", text)
        self.assertNotIn(link, text)
        self.assertEqual(self.r.keys(), [KEY])
        recorded = REPORT.replace("/issues/3)", "/issues/3#issuecomment-2)")
        self.r = sync.Registry()
        self.profile(f"| 复测 | {link}4 |")
        self.r.issue(form, replies)
        out, _ = sync.render(self.r, live(), recorded, HOME)
        self.assertNotIn("待人工核对", out[sync.REPORT])

    def test_help_completion_prompts_without_granting_credit(self):
        thread = issue("### 项目或原 Issue 链接\nOrg/Project", number=8)
        self.r.help_replies(thread, [
            dict(issue("/完成\r\n实测记录"), id=11),
            dict(issue("/完成\n> 引用"), id=12),
            dict(issue("/完成\n" + URL), id=13),
            dict(issue("/完成\n记录"), id=14, user={"login": "worker", "type": "Bot"}),
            dict(issue("已完成测试"), id=15),
        ])
        out, _ = sync.render(self.r, live(), REPORT, HOME)
        self.assertIn("[求助 #8]", out[sync.REPORT])
        self.assertIn("1 条非 PR 交付线索", out[sync.REPORT])
        self.assertNotIn("实测记录", out[sync.REPORT])
        proof = f"{sync.HOME}/issues/8#issuecomment-11"
        recorded = REPORT.replace("preserved", proof)
        out, _ = sync.render(self.r, live(), recorded, HOME)
        self.assertNotIn("待人工核对", out[sync.REPORT])

    def test_feedback_respects_credit_and_opt_out(self):
        link = "https://github.com/Org/Project/issues/3#issuecomment-42"
        self.r.issue(issue(link, login="Bob"), [])
        out, _ = sync.render(self.r, {}, REPORT.replace("preserved", link), HOME)
        self.assertIn("1 条非 PR 交付线索", out[sync.REPORT])
        self.r.issue(issue("### 希望怎样署名？\n不展示", login="Bob"), [])
        out, _ = sync.render(self.r, {}, REPORT, HOME)
        self.assertNotIn("待人工核对", out[sync.REPORT])

    def test_verified_registration_creates_a_profile_only_once(self):
        self.r.issue(issue(URL + "\n### 希望怎样署名？\n\nAnn Lee"), [])
        out, _ = sync.render(self.r, live(), REPORT, HOME)
        name = "志愿者档案/ann.md"
        self.assertIn("# Ann Lee", out[name])
        self.assertIn("[档案](" + name + ")", out[sync.REPORT])
        self.assertEqual(out[name].count(URL), 1)
        with TemporaryDirectory() as tmp:
            p = Path(tmp) / "ann.md"
            p.write_text(out[name], encoding="utf-8")
            r = sync.Registry()
            r.profile(p)
            self.assertEqual(r.keys(), [])
            r.issue(issue(URL + "\n### 希望怎样署名？\n\nAnn Lee"), [])
            again, _ = sync.render(r, live(), out[sync.REPORT], out["README.md"])
            self.assertNotIn(name, again)
            self.assertEqual(again[sync.REPORT], out[sync.REPORT])
            merged, _ = sync.render(r, live("MERGED"), out[sync.REPORT], HOME)
            self.assertIn("已合并", merged[name])

    def test_addition_and_withdrawal_preserve_curated_rows(self):
        self.profile(f"| {URL} | testing notes |")
        self.r.issue(issue(URL + "\n" + URL + "3"), [])
        extra = sync.Pull("Org/Project", 123, "ann", "OPEN")
        out, _ = sync.render(self.r, {**live(), extra.key: extra}, REPORT, HOME)
        name = "志愿者档案/ann.md"
        self.assertIn("testing notes", out[name])
        self.assertIn(extra.link(), out[name])
        self.assertNotIn(live()[KEY].link(), out[name])
        original = self.r.archives["ann"][1]
        with TemporaryDirectory() as tmp:
            p = Path(tmp) / "ann.md"
            p.write_text(out[name], encoding="utf-8")
            r = sync.Registry()
            r.profile(p)
            self.assertEqual(r.keys(), [KEY])
            after, _ = sync.render(r, live(), out[sync.REPORT], HOME)
            self.assertEqual(after[name], original)

    def test_no_public_profile_for_hidden_or_unmatched_registration(self):
        for body, author in [(URL, "bob"), (URL + "\n### 希望怎样署名？\n不展示", "ann")]:
            r = sync.Registry()
            r.issue(issue(body), [])
            out, _ = sync.render(r, live(author=author), REPORT, HOME)
            self.assertNotIn("志愿者档案/ann.md", out)

    def test_corrected_registration_cannot_retain_generated_evidence(self):
        self.r.issue(issue(), [])
        out, _ = sync.render(self.r, live(), REPORT, HOME)
        name = "志愿者档案/ann.md"
        with TemporaryDirectory() as tmp:
            p = Path(tmp) / "ann.md"
            p.write_text(out[name], encoding="utf-8")
            r = sync.Registry()
            r.profile(p)
            r.issue(issue(URL + "\n### 希望怎样署名？\n不展示"), [])
            private, _ = sync.render(r, live(), out[sync.REPORT], HOME)
            self.assertIsNone(private[name])
            self.assertNotIn(URL, private[sync.REPORT])

    def test_malformed_markers_fail_closed(self):
        for text in ["", REPORT * 2, REPORT.replace("stats:start", "missing")]:
            with self.assertRaises(ValueError):
                sync.render(self.r, {}, text, HOME)

    def test_graphql_partial_data_and_private_repo(self):
        valid = {"isPrivate": False, "nameWithOwner": "Org/Project",
                 "pullRequest": {"author": {"login": "Ann"}, "state": "OPEN"}}
        with patch.object(sync, "api", return_value={
            "data": {"p0": valid, "p1": None, "p2": dict(valid, isPrivate=True)},
            "errors": [{"type": "NOT_FOUND", "path": ["p1"]}],
        }):
            self.assertEqual(sync.lookup([KEY, ("x/y", 1), ("a/b", 2)]), live())

    def test_rate_limit_cannot_generate_false_closures(self):
        with patch.object(sync, "api", return_value={"errors": [{"type": "RATE_LIMITED"}]}):
            with self.assertRaises(RuntimeError):
                sync.lookup([KEY])


if __name__ == "__main__":
    unittest.main()
