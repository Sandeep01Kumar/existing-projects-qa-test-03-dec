const http = require('http');

// PORT arrives as a string and is the only configuration surface, so an invalid
// value has to fail here, before any server is created.
function resolvePort(rawPort) {
  if (rawPort === undefined || rawPort.trim() === '') {
    return 3000;
  }

  // Only a run of digits is accepted: Number() would otherwise coerce values
  // like "1e4", "+3000", " 3000 " and "0x400" into an in-range integer.
  const candidate = /^[0-9]+$/.test(rawPort) ? Number(rawPort) : NaN;

  if (!Number.isInteger(candidate) || candidate < 1024 || candidate > 65535) {
    throw new Error(
      `Invalid PORT "${rawPort}": expected an integer between 1024 and 65535 ` +
        '(for example PORT=3000).'
    );
  }

  return candidate;
}

function parsePathname(requestUrl) {
  try {
    // The base only lets a path-only target parse; it is never contacted.
    return new URL(requestUrl, 'http://localhost').pathname;
  } catch {
    // A target the parser rejects matches no route, so it falls to the catch-all.
    return requestUrl;
  }
}

function logRequest(method, pathname) {
  console.log(`${new Date().toISOString()} ${method} ${pathname}`);
}

// The only place any response is written.
function sendText(response, statusCode, body) {
  response.statusCode = statusCode;
  response.setHeader('Content-Type', 'text/plain');
  response.setHeader('Content-Length', Buffer.byteLength(body));
  response.end(body);
}

function handleHello(response) {
  sendText(response, 200, 'Hello world');
}

function handleNotFound(response) {
  sendText(response, 404, 'Not Found');
}

function requestListener(request, response) {
  const pathname = parsePathname(request.url);
  logRequest(request.method, pathname);
  // The key carries the method, so a wrong method misses the table on its own.
  const handler = routes.get(`${request.method} ${pathname}`) ?? handleNotFound;
  handler(response);
}

function handleBindError(error) {
  let detail = error.message;

  if (error.code === 'EADDRINUSE') {
    detail =
      'address already in use. Stop the process using it or start with a ' +
      'different port, for example PORT=3001.';
  }

  console.error(`Cannot bind port ${port}: ${detail}`);
  process.exit(1);
}

function shutdown() {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`Server shutting down on port ${port}`);
  // Installing this listener removed Node's default terminate action, so the
  // process exits itself once close() has released the port.
  server.close(() => process.exit(0));

  // closeIdleConnections() arrived in Node v18.2.0 while the floor here is
  // 18.0.0, so idle keep-alive sockets are released only when it exists.
  if (typeof server.closeIdleConnections === 'function') {
    server.closeIdleConnections();
  }
}

const routes = new Map([['GET /hello', handleHello]]);

let port;
let shuttingDown = false;

try {
  port = resolvePort(process.env.PORT);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

const server = http.createServer(requestListener);

// Bind failures arrive as an asynchronous 'error' event rather than as a throw
// from listen(), so they need this listener instead of a try/catch.
server.on('error', handleBindError);

// Registered before listening so a signal during startup is still handled.
process.on('SIGINT', shutdown);

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
