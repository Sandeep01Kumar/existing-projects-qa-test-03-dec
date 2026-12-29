# Node.js Tutorial: Hello World HTTP Server

A minimal Node.js HTTP server written directly against the built-in `http` module.
There is no framework, no router, no middleware and no dependency of any kind, so
every step from an incoming request to an outgoing response is visible in the code.

The whole application is one readable file, `server.js`. It has a single route
(`GET /hello`), a single catch-all that answers every other method and path with
`404`, one console line for every request, and a shutdown path that exits when
you press CTRL+C.

The project is three files at the repository root:

| File | Contents |
| --- | --- |
| `server.js` | The whole application: port, routing, logging, responses, errors, shutdown |
| `package.json` | The npm manifest: metadata, the `start` script, the Node.js floor |
| `README.md` | This document |

## Prerequisites

Node.js `>=18.0.0`, the floor declared under `engines.node` in `package.json`.
Check the version you have installed:

```console
$ node --version
v22.24.0
```

Any version from `v18.0.0` onward works.

## Installation

Nothing to install. The application imports only the built-in `http` module and
`package.json` declares no dependencies, so there is no `npm install` step and
nothing is downloaded. A fresh clone runs as it stands.

## Running the server

Start the server with `node server.js`:

```console
$ node server.js
Server listening on port 3000
```

`npm start` runs the same command, because `scripts.start` in `package.json` is
`node server.js`:

```console
$ npm start

> nodejs-tutorial-hello-world@1.0.0 start
> node server.js

Server listening on port 3000
```

Leave the server running in that terminal and open a second terminal for the next
section.

## Testing the server

Send requests to the server with `curl` from the second terminal. The `-i` flag
prints the status line and headers, and `-s` hides curl's progress meter.

The success case, `GET /hello`:

```console
$ curl -i -s http://localhost:3000/hello
HTTP/1.1 200 OK
Content-Type: text/plain
Content-Length: 11
Date: Tue, 29 Dec 2026 09:44:40 GMT
Connection: keep-alive
Keep-Alive: timeout=5

Hello world
```

An unknown path, `GET /invalid`:

```console
$ curl -i -s http://localhost:3000/invalid
HTTP/1.1 404 Not Found
Content-Type: text/plain
Content-Length: 9
Date: Tue, 29 Dec 2026 09:44:40 GMT
Connection: keep-alive
Keep-Alive: timeout=5

Not Found
```

A known path with a method the route does not accept, `POST /hello`:

```console
$ curl -i -s -X POST http://localhost:3000/hello
HTTP/1.1 404 Not Found
Content-Type: text/plain
Content-Length: 9
Date: Tue, 29 Dec 2026 09:44:40 GMT
Connection: keep-alive
Keep-Alive: timeout=5

Not Found
```

## Expected output

### Responses

Every response is plain text. `server.js` sets the status, `Content-Type` and a
`Content-Length` computed from the body; Node itself adds `Date`, `Connection`
and `Keep-Alive`. The `Date` value always reflects the current clock, while the
status line, `Content-Type` and `Content-Length` are fixed by the application.

| Request | Status | `Content-Type` | `Content-Length` | Body |
| --- | --- | --- | --- | --- |
| `GET /hello` | `200 OK` | `text/plain` | `11` | `Hello world` |
| any other method or path | `404 Not Found` | `text/plain` | `9` | `Not Found` |

Three details are intentional:

- `POST /hello` answers `404`, not `405`. Only the single `GET /hello` route
  exists, so a request that misses it falls to the catch-all.
- `HEAD /hello` also answers `404`, with the same status and headers and no
  body, because Node sends no body for a `HEAD` response.
- A query string does not change which route matches.
  `curl -i -s 'http://localhost:3000/hello?x=1'` receives the `200` response with
  `Hello world`, and its log line reads `GET /hello`.

### Request log lines

The server prints one line to stdout for every request, before it matches the
route. The format is the ISO-8601 timestamp from `new Date().toISOString()`, the
HTTP method, and the request pathname. After the three requests above, the
server's terminal shows:

```console
Server listening on port 3000
2026-12-29T09:44:40.593Z GET /hello
2026-12-29T09:44:40.644Z GET /invalid
2026-12-29T09:44:40.672Z POST /hello
```

Unmatched paths and unaccepted methods are logged too, because the line is
printed before route matching runs.

## Shutdown

Press CTRL+C in the terminal running the server. It prints one line on stdout:

```console
Server shutting down on port 3000
```

The server then stops accepting connections, releases the connections it still
holds, and exits with status `0`. Pressing CTRL+C a second time while shutdown is
already under way prints nothing further.

## Configuring the port

`PORT` is the only environment variable the server reads. When it is unset, the
server listens on port `3000`.

Set `PORT` on the same command line that starts the server (bash and other POSIX
shells):

```console
$ PORT=4000 node server.js
Server listening on port 4000
```

The server then answers on that port, and the other one is not bound:

```console
$ curl -i -s http://localhost:4000/hello
HTTP/1.1 200 OK
Content-Type: text/plain
Content-Length: 11
Date: Tue, 29 Dec 2026 09:44:40 GMT
Connection: keep-alive
Keep-Alive: timeout=5

Hello world
```

The accepted range is `1024` to `65535` inclusive, and an unset or empty value
falls back to `3000`. Any other value must consist of digits only and fall inside
that range.

An invalid value prints an actionable message to stderr and exits with status `1`
without binding a port:

```console
$ PORT=abc node server.js
Invalid PORT "abc": expected an integer between 1024 and 65535 (for example PORT=3000).
$ echo $?
1
```

The same check rejects `3000abc` (the whole value must be digits), `1023` (below
the range) and `65536` (above it). It also rejects a privileged port: `PORT=80`
fails with that same message, because `PORT` is the only configuration surface
and nothing else authorizes a privileged bind.

If the port is valid but already in use, the server prints the reason to stderr
and exits with status `1`:

```console
$ node server.js
Cannot bind port 3000: address already in use. Stop the process using it or start with a different port, for example PORT=3001.
```

Any other bind failure prints `Cannot bind port <PORT>: <error message>`, where
the error message comes from the operating system.
