const test = require("node:test");
const assert = require("node:assert/strict");
const { readClaims, attachClaims } = require("../build/tests/claims.js");
const { getFeedItem, listFeed } = require("../build/tests/feed.js");

const req = { source: "github", issueNumber: "17", status: "open", commentCount: 2,
  comments: [{id: 42, author: "helper"}, {id: 43, author: "reviewer"}] };
const holder = { login: "helper", comment: 42, expires: "2099-02-01T00:00:00Z" };
const row = { open: true, limit: 2, count: 2, through: 43, holders: [holder] };

test("expiry is exclusive and a valid empty list is distinct from missing data", () => {
  assert.equal(readClaims(row, req, true, Date.parse(holder.expires)-1).holders.length, 1);
  assert.equal(readClaims(row, req, true, Date.parse(holder.expires)).holders.length, 0);
  assert.equal(readClaims(undefined, req, false), undefined);
});

test("hide missing, stale, malformed and partial snapshots", () => {
  for (const patch of [{open:false}, {limit:20}, {limit:0}, {count:3}, {through:42}, {holders:[null]},
                       {holders:[holder, holder]}, {holders:[{...holder, login:"other"}]},
                       {holders:[{...holder, expires:"bad"}]}]) {
    assert.equal(readClaims({...row, ...patch}, req, true), undefined);
  }
  for (const patch of [{status:"closed"}, {source:"site"}, {commentsIncomplete:true}]) {
    assert.equal(readClaims(row, {...req, ...patch}, true), undefined);
  }
});

test("list and detail share one snapshot, full moves to paired, stale data never shows vacancies", async (t) => {
  let clock = Date.now();
  t.mock.method(Date, "now", () => clock);
  const time = "2026-12-31T02:00:00Z";
  const issue = {number:17, title:"[求助] demo", state:"open", created_at:time, comments:2};
  const comments = req.comments.map(c => ({id:c.id, user:{login:c.author}, created_at:time, body:"/认领"}));
  let reads = 0;
  t.mock.method(global, "fetch", async (url) => {
    if (url.includes("/contents/data/claims.json")) {
      reads++;
      if (reads > 1) return new Response(null, {status:429});
      return Response.json({17:{...row, limit:1}, 18:row});
    }
    if (url.includes("/17/comments")) return Response.json(comments);
    return Response.json([issue, {...issue, number:18}, {...issue, number:19, state:"closed"}]);
  });
  const [feed, detail] = await Promise.all([listFeed(), getFeedItem("gh-17")]);
  assert.equal(reads, 1);
  assert.equal(detail.request.status, "paired");
  assert.deepEqual(detail.request.claims.holders, [holder]);
  const find = id => feed.requests.find(r => r.id === id);
  assert.equal(find("gh-17").status, "paired");
  assert.equal(find("gh-18").status, "open");
  assert.equal(find("gh-19").claims, undefined);
  clock += 61000;
  const later = {...req};
  await attachClaims([later]);
  assert.equal(reads, 2);
  assert.equal(later.claims, undefined);
});
