"""Process new GitHub help commands in order. Only an accepted claim holds a slot."""
from datetime import datetime, timedelta, timezone
import json
import re

from .contributions import HOME, LOGIN, ROOT, pages

DATA = ROOT / "data" / "claims.json"
BOARD = ROOT / "认领看板.md"
LIMIT = re.compile(r"^### 同时认领人数上限[ \t]*\n\s*([123])(?: 人)?[ \t]*$", re.M)
LEASE = timedelta(hours=72)
CN = timezone(timedelta(hours=8))


def parse_time(stamp):
    return datetime.fromisoformat(stamp.replace("Z", "+00:00"))


def iso(t):
    return t.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")


def advance(issue, comments, previous, now):
    """Advance once per new comment, including rejected claims, even after deletion."""
    by_id = {c["id"]: c for c in comments}
    if len(by_id) != issue["comments"]:
        raise RuntimeError(f'Incomplete comment snapshot for #{issue["number"]}')
    setting = LIMIT.search((issue.get("body") or "").replace("\r", ""))
    limit = int(setting[1]) if setting else 2
    if previous.get("issueId") != issue["id"]:
        previous = {}
    cursor = previous.get("through", 0)
    active = {}
    for h in previous.get("holders", []):
        author = by_id.get(h["comment"], {}).get("user") or {}
        if author.get("id") == h["userId"] and re.fullmatch(LOGIN, author.get("login") or ""):
            active[h["userId"]] = dict(h, login=author["login"])
    if issue["state"] != "open":
        active.clear()

    def expire(at):
        for uid, holder in list(active.items()):
            if parse_time(holder["expires"]) <= at:
                del active[uid]

    for cid, c in sorted(by_id.items()):
        if cid <= cursor:
            continue
        cursor = cid
        user = c.get("user") or {}
        if (issue["state"] != "open" or user.get("type") != "User"
                or not re.fullmatch(LOGIN, user.get("login") or "")
                or not isinstance(user.get("id"), int)):
            continue
        uid = user["id"]
        at = parse_time(c["created_at"])
        expire(at)
        cmd = (c.get("body") or "").strip().split("\n", 1)[0].strip()
        if cmd in ("/释放", "/完成"):
            active.pop(uid, None)
        elif ((cmd == "/认领" and uid not in active and len(active) < limit)
              or (cmd == "/续领" and uid in list(active)[:limit])):
            active[uid] = {"userId": uid, "login": user["login"], "comment": cid,
                           "expires": iso(at + LEASE)}

    expire(now)
    # If the requester reduces the limit, respect existing commitments until release.
    return {"issueId": issue["id"], "through": cursor, "count": len(by_id),
            "open": issue["state"] == "open", "limit": max(limit, len(active)),
            "holders": list(active.values())}


def board(rows):
    lines = ["# 求助认领看板", "",
             "在求助原帖单独发一条评论，首行写 `/认领`，第二行说明分工。**看到自己在名单里再开工。**",
             "按 GitHub 评论顺序分配，满员不排队。名额保留 72 小时。新评论首行写 `/续领`、`/释放` 或 `/完成`。",
             "下表仅列开放求助。时间为北京时间，已到期的名额自动失效。操作后等统计任务跑完再刷新。",
             "", "| 原帖 | 已认领 / 上限 | 认领人、分工与到期时间 |", "| --- | --- | --- |"]
    for number in sorted(rows, key=int, reverse=True):
        row = rows[number]
        if not row["open"]:
            continue
        url = f"{HOME}/issues/{number}"
        holders = []
        for h in row["holders"]:
            end = parse_time(h["expires"]).astimezone(CN).strftime("%m-%d %H:%M")
            holders.append(f'[{h["login"]}]({url}#issuecomment-{h["comment"]}) 至 {end}')
        names = " · ".join(holders) or "暂无正式认领"
        lines.append(f'| [求助 #{number}]({url}) | {len(holders)} / {row["limit"]} | {names} |')
    return "\n".join(lines) + "\n"


def main():
    previous = json.loads(DATA.read_text(encoding="utf-8")) if DATA.exists() else {}
    issues = {i["number"]: i for i in pages("issues?state=all&sort=created&direction=asc")
              if "pull_request" not in i and i["title"].strip().startswith("[求助]")}
    threads = {n: [] for n in issues}
    for c in pages("issues/comments?sort=created&direction=asc"):
        n = int(c["issue_url"].rsplit("/", 1)[1])
        if n in threads:
            threads[n].append(c)
    now = datetime.now(timezone.utc)
    rows = {str(n): advance(i, threads[n], previous.get(str(n), {}), now)
            for n, i in issues.items()}
    DATA.parent.mkdir(exist_ok=True)
    DATA.write_text(json.dumps(rows, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    BOARD.write_text(board(rows), encoding="utf-8")
    print(f"已核对 {len(rows)} 条求助的认领记录")


if __name__ == "__main__":
    main()
