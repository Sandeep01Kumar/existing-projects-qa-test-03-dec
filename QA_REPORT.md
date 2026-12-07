# QA Report: hello_world Node.js server

## Response

- `node server.js` started a listener that printed `Server running at http://127.0.0.1:3000/` on stdout and wrote zero bytes to stderr.
- `curl -s -i http://127.0.0.1:3000/` returned `HTTP/1.1 200 OK` with `Content-Type: text/plain` and `Content-Length: 14`.
- The "Hello World" text was confirmed: the body is byte-exact `Hello, World!` followed by a newline (72,101,108,108,111,44,32,87,111,114,108,100,33,10), so the served wording is `Hello, World!` plus a trailing newline rather than the request's `Hello World`.
- `curl -s -o NUL -w "%{http_code} %{size_download}" http://127.0.0.1:3000/health` returned `200 14`, identical to the response for `/`, so no not-found behaviour exists to test.

## Test coverage

- No test file exercises the server: the only test-named files are `LoginTest.java`, whose `main` body is the bare identifier `Web`, and the zero-byte `test.txt.txt`, and no file other than this report references `server.js`.
- The `test` script is npm's placeholder `echo "Error: no test specified" && exit 1`, so the package runs no automated check against the server.
- `main` in `package.json` names `index.js`, a file that does not exist.
- No test runner, assertion or HTTP-client library, coverage tool or CI workflow exists, and the dependency tree is empty with zero dependencies and zero `node_modules` entries in the lockfile.

## Untested error paths

- `EADDRINUSE` was exercised: a second instance started while port 3000 was held exited with code 1 and printed `Error: listen EADDRINUSE: address already in use 127.0.0.1:3000` under `throw er; // Unhandled 'error' event`.
- The npm script failure was exercised: `npm test` exited with code 1 after printing `> hello_world@1.0.0 test` and `Error: no test specified`.
- `EACCES` on bind is untested because the two-check budget is spent and provoking it needs elevated or restricted privileges that would change the environment the other checks ran in.
- Any server `'error'` event other than the bind failure is untested because no `'error'` listener is installed, so such an event terminates the process as the bind failure did, and no trigger for one exists within the two-check budget.
- `SIGINT`/`SIGTERM` graceful shutdown is untested because no handler is installed, so termination is abrupt; stopping the serving process for cleanup produced no shutdown output, and that stop was teardown rather than a test.

Runtime: Node v22.23.5, the installed version; no other version was tested.
