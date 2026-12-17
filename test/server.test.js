import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { server } from "../src/server.js";

let base;
before(async () => {
  await new Promise((done) => server.listen(0, done));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

test("health endpoint answers", async () => {
  assert.equal((await fetch(`${base}/health`)).status, 200);
});

test("metrics are in Prometheus text format", async () => {
  assert.match(await (await fetch(`${base}/metrics`)).text(), /http_requests_total\{result="ok"\} \d+/);
});

test("bad input gives 400, not a crash", async () => {
  const r = await fetch(`${base}/clashes`, { method: "POST", body: "not json" });
  assert.equal(r.status, 400);
});
