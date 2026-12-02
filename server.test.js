const test = require('node:test');
const assert = require('node:assert/strict');

require('./server.js');

const url = 'http://127.0.0.1:3000/';

// The listener binds asynchronously and exports no handle, so retry until it accepts.
async function send(method) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await fetch(url, { method });
    } catch (error) {
      if (attempt === 40) throw error;
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
  }
}

test('GET / responds 200 with the exact body', async () => {
  try {
    const res = await send('GET');
    assert.equal(res.status, 200);
    assert.equal(await res.text(), 'Hello, World!\n');
  } catch (error) {
    process.exitCode = 1;
    throw error;
  }
});

test('POST / responds identically', async () => {
  try {
    const res = await send('POST');
    assert.equal(res.status, 200);
    assert.equal(await res.text(), 'Hello, World!\n');
  } catch (error) {
    process.exitCode = 1;
    throw error;
  }
});

// server.js exports no handle to close, so end the process once the cases are done.
test.after(() => setImmediate(() => process.exit(process.exitCode ?? 0)));
