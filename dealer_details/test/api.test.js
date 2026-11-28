const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../server");

async function withServer(run) {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    await run(base);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test("health endpoint identifies the service", async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/health`);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).status, "ok");
  });
});

test("allprice returns a list for an available product", async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/allprice/headphones`);
    const data = await response.json();
    assert.equal(response.status, 200);
    assert.ok(Array.isArray(data.prices));
    assert.ok(data.prices.length > 0);
  });
});

test("price lookup is case-insensitive", async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/price/binglee/headphones`);
    assert.equal(response.status, 200);
    assert.match((await response.json()).message, /costs/);
  });
});

test("unknown dealer returns 404 JSON", async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/price/not-a-dealer/Laptop`);
    assert.equal(response.status, 404);
    assert.ok((await response.json()).message);
  });
});
