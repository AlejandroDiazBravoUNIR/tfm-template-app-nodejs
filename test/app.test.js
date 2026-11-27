const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

function withServer(fn) {
  return new Promise((resolve, reject) => {
    const server = app.listen(0, async () => {
      try {
        await fn(server.address().port);
        server.close(resolve);
      } catch (err) {
        server.close(() => reject(err));
      }
    });
  });
}

test('GET /health responde 200', () =>
  withServer(async (port) => {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.strictEqual(res.status, 200);
    assert.deepStrictEqual(await res.json(), { status: 'ok' });
  }));

test('GET / devuelve el saludo', () =>
  withServer(async (port) => {
    const res = await fetch(`http://127.0.0.1:${port}/`);
    const body = await res.json();
    assert.strictEqual(body.message, 'Hello World!');
  }));
