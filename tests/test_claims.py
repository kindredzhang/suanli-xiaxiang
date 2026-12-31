from datetime import datetime, timedelta, timezone
import unittest

from scripts import claims

START = datetime(2026, 12, 31, tzinfo=timezone.utc)


def post(cid, uid, text="/认领", hour=0, **user):
    return {"id": cid, "body": text, "created_at": claims.iso(START + timedelta(hours=hour)),
            "user": dict({"id": uid, "login": f"helper-{uid}", "type": "User"}, **user)}


def sync(batch, old=None, hour=0, **fields):
    issue = dict({"id": 456, "number": 17, "comments": len(batch), "state": "open"}, **fields)
    return claims.advance(issue, batch, old or {}, START + timedelta(hours=hour))


def people(row):
    return [h["userId"] for h in row["holders"]]


class Claims(unittest.TestCase):
    def test_simultaneous_claims_and_repeat_delivery(self):
        batch = [post(3, 3), post(1, 1), post(4, 4), post(2, 2)]
        result = sync(batch)
        self.assertEqual(people(result), [1, 2])
        self.assertEqual(sync(list(reversed(batch)), result), result)

    def test_rejected_attempt_does_not_become_a_waitlist(self):
        batch = [post(1, 1), post(2, 2), post(3, 3)]
        result = sync(batch)
        batch += [post(4, 1, "/完成\nPR 已提交"), post(5, 3, "/续领")]
        result = sync(batch, result)
        self.assertEqual(people(result), [2])
        self.assertEqual(people(sync(batch + [post(6, 3)], result)), [2, 3])

    def test_expiry_and_explicit_renewal(self):
        a = post(1, 1)
        self.assertEqual(people(sync([a, post(2, 1, hour=71)], hour=72)), [])
        self.assertEqual(people(sync([a, post(2, 1, "/续领", 71)], hour=72)), [1])
        self.assertEqual(people(sync([a, post(2, 1, "/续领", 72)], hour=72)), [])
        self.assertEqual(people(sync([a, post(2, 2, hour=72)], hour=72)), [2])

    def test_delete_and_edit_cannot_promote_previous_loser(self):
        batch = [post(1, 1), post(2, 2), post(3, 3), post(4, 4, "复测")]
        previous = sync(batch)
        batch[3]["body"] = "/认领"
        self.assertEqual(people(sync(batch[1:], previous)), [2])

    def test_identity_is_stable_and_release_is_personal(self):
        batch = [post(1, 1, "/认领\r\n只测安卓"), post(2, 1, login="renamed"),
                 post(3, 2, "/释放"), post(4, 3, "/释放 @helper-1")]
        self.assertEqual(people(sync(batch)), [1])
        self.assertEqual(people(sync(batch + [post(5, 1, "/释放", login="renamed")])), [])

    def test_no_implicit_claims_or_bot_injection(self):
        batch = [post(1, 1, "我来看看"), post(2, 2, "> /认领"), post(3, 3, type="Bot"),
                 post(4, 4, "普通回答\n/认领"), post(5, 5, login="injection|")]
        self.assertEqual(people(sync(batch)), [])

    def test_request_limits_and_closed_issues(self):
        batch = [post(i, i) for i in range(1, 6)]
        for limit in (1, 2, 3, 9):
            row = sync(batch, body=f"### 同时认领人数上限\r\n\r\n{limit} 人\r\n")
            self.assertEqual(len(people(row)), limit if limit <= 3 else 2)
        closed = sync(batch, sync(batch), state="closed")
        self.assertEqual(people(sync(batch, closed)), [])
        self.assertNotIn("求助 #17", claims.board({"17": closed}))

    def test_incomplete_snapshot_fails_before_advancing_cursor(self):
        with self.assertRaises(RuntimeError):
            sync([post(1, 1)], comments=2)

    def test_reducing_capacity_grandfathers_current_work_without_renewing_overflow(self):
        batch = [post(1, 1), post(2, 2)]
        initial = sync(batch)
        limit = "### 同时认领人数上限\n\n1 人"
        batch += [post(3, 1, "/续领", 48), post(4, 2, "/续领", 48), post(5, 3, hour=48)]
        row = sync(batch, initial, hour=48, body=limit)
        self.assertEqual((row["limit"], people(row)), (2, [1, 2]))
        row = sync(batch, row, hour=72, body=limit)
        self.assertEqual((row["limit"], people(row)), (1, [1]))

    def test_name_change_uses_stable_user_id(self):
        old = sync([post(1, 1)])
        row = sync([post(1, 1, login="new-login")], old)
        self.assertEqual(row["holders"][0]["login"], "new-login")

    def test_board_only_links_to_comments_and_omits_comment_text(self):
        output = claims.board({"17": sync([post(42, 1, "/认领\n<script>")])})
        self.assertIn("1 / 2", output)
        self.assertIn("issues/17#issuecomment-42", output)
        self.assertNotIn("<script>", output)
