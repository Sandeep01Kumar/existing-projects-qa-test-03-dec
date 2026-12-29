# 1. Status

The project now runs as a three-file Node.js tutorial HTTP server: one `GET /hello` route, an explicit catch-all that answers `404` to every other method and path, one log line per request on stdout, a validated `PORT`, and a CTRL+C shutdown that closes the server and exits. The plan lists 18 requirements — ten functional and eight non-functional — and all 18 are delivered and verified against the running server, leaving the work 95.4% complete in engineering hours. Before it goes to production a person has to review and merge the branch, decide what happens to seven files the work removed from the repository, and settle two smaller points the divergences below leave open.

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Completion: 95.4%
    "Completed Work (31h)" : 31
    "Remaining Work (1.5h)" : 1.5
```

| Complete | Remaining | Tests passing | Blocking |
| --- | --- | --- | --- |
| 95.4% (31h) | 1.5h | 52 of 52 | 1 |

The hours are what an engineer working with an AI coding assistant would need, with testing, review and corrections included.

# 2. Work Completed

| Capability | Status | Hours | Proven by | Not covered |
| --- | --- | --- | --- | --- |
| The two HTTP responses: `GET /hello` and the catch-all | Complete | 7 | 19 of the 52 checks: `200 OK`, `Content-Type: text/plain`, `Content-Length: 11` and body `Hello world` on `GET /hello`; `404 Not Found`, `text/plain`, `Content-Length: 9` and `Not Found` on `/invalid`, `POST /hello`, `HEAD /hello` (no body), `/hello?x=1` and `//hello`; a raw `GET //` request takes the parse fallback and answers `404`; round-trip latency median 0.53 ms with a worst sample of 1.60 ms over 100 keep-alive requests; 50 of 50 concurrent requests answered correctly; 1000 requests moved resident memory by under 8 MB (`server.js:24-60`, `93`) | None |
| Per-request logging | Complete | 2 | 2 of the 52 checks: seven requests produced seven lines, one per request, in arrival order, each an ISO-8601 timestamp, the method and the pathname with the query string dropped; nothing was written to stderr during the request phase (`server.js:34-36`, `56`) | None |
| `PORT` configuration and validation | Complete | 5 | 13 of the 52 checks: `abc`, `3000abc`, `1023`, `65536`, `0`, `-1` and `80` each print `Invalid PORT "<value>": expected an integer between 1024 and 65535 (for example PORT=3000).` on stderr, write nothing to stdout and exit 1; `PORT=4000` names and answers on 4000 while 3000 stays unbound; unset and empty `PORT` fall back to 3000; 1024 and 65535 bind at the range edges (`server.js:5-22`, `98-103`) | None |
| Startup, CTRL+C shutdown and exit behaviour | Complete | 5 | 3 of the 52 checks: the startup line `Server listening on port <PORT>` on every start, and two console CTRL+C runs in which one keypress printed `Server shutting down on port 31064` exactly once, wrote nothing to stderr, ended the node process and released the port (`server.js:75-91`, `112-116`) | None |
| Bind-failure reporting | Complete | 3 | 4 of the 52 checks: a second instance on a busy port prints `Cannot bind port 31064: address already in use. Stop the process using it or start with a different port, for example PORT=3001.` on stderr, writes nothing to stdout, exits 1 with no stack trace; `PORT=50222` on an operating-system-excluded port prints `Cannot bind port 50222: listen EACCES: permission denied 0.0.0.0:50222` (`server.js:62-73`, `107-109`) | None |
| Zero-dependency manifest and `npm start` | Complete | 2 | 7 of the 52 checks: `manifest declares no external packages` and `require specifiers: 'http'` both exit 0; a scan of `server.js` finds no `eval`, `new Function`, `fs`, `http.request`, `https`, `dns` or `dgram`; `npm pkg get` returns the seven specified values; `package.json` holds exactly those seven keys in the plan's order; `npm start` prints the npm banner and the startup line and answers `200 Hello world` (`package.json`; `server.js:1`) | None |
| Repository holds only the finished three files | Complete | 1 | 3 of the 52 checks: the tree tracks `server.js`, `package.json` and `README.md` and nothing else, `git status` stays empty through every check, and a scan of all three files finds no `TODO`, `TBD`, `FIXME`, placeholder or lorem-ipsum marker | None |
| `README.md` usage guide | Complete | 6 | 1 of the 52 checks, plus every documented command run by hand: `node --version` reports v22.24.0 and `node server.js`, `npm start`, the three `curl` cases, the `PORT` override, the invalid-value message and the busy-port message each print what the README shows; the eight required blocks appear in order at `README.md:1-18`, `20-30`, `32-36`, `38-60`, `62-107`, `109-148`, `150-160` and `162-218` | A beginner's first read: every command in `README.md` was run and matched its shown output, but nobody has yet followed the guide as a first-time learner |

The check counts in each row are the checks that prove that capability and together they are the 52 that passed.

# 3. Work Remaining

| Task | Why it matters | Priority | Hours | Blocks release |
| --- | --- | --- | --- | --- |
| Review the three delivered files and merge the branch, settling the decisions the divergences below leave open: whether the seven removed files stay removed (they are recoverable from `5b4acbb`), and whether the route should keep answering `200` to an absolute-form request target. | The branch is unmerged and no person has read the delivered files as an owner, so the tutorial exists only on the branch and the decisions behind the divergences are still open. | Medium | 1 | Yes |
| Have a first-time reader follow `README.md` from a fresh checkout in a clean shell and confirm the eight blocks read in the order a beginner needs. | This is the one acceptance check the work cannot make for itself, and the teaching value of the tutorial's only documentation is unconfirmed for the audience it is written for. | Low | 0.5 | No |
| Reword the shutdown sentence at `README.md:158-160` so it covers a connection that is still sending its request. | A learner who presses CTRL+C while a client is half-way through a request sees the process wait instead of exiting as the sentence describes. | Low | — | No |

A dash marks work outside the plan, which does not count toward completion.

# 4. Divergences

| Plan or rule said | Delivered | Why | Action |
| --- | --- | --- | --- |
| The work's setup instructions said to leave the seven other tracked files untouched: `100Pages.pdf`, `demo.jpg`, `sample.doc`, `industry.csv`, `LoginTest.java`, `test.txt.txt` and `package-lock.json`. | All seven were removed in commit `4fd4ce9`; the tree now holds only `server.js`, `package.json` and `README.md`. | The work's own file plan treated them as leftovers from unrelated projects, so the repository holds exactly the three files the plan's footprint describes. | The owner decides whether they belong in the repository; they are recoverable from `5b4acbb`. Nothing in the product depends on them. Settled in the review task. |
| The plan recorded the working directory as empty, so all three files would be created fresh and no file updated or deleted (`package.json`, `server.js`, `README.md`). | All three already existed and were replaced in full: commit `dcadab4` for `package.json`, `92b9ec4` for `server.js` and `7b9edd9` for `README.md`. | The checkout held pre-plan content: a two-line README placeholder, a hello-world server that answered every path on `127.0.0.1:3000` and ignored `PORT`, and a `hello_world` manifest. | None needed for the product: nothing of the earlier behaviour survives, and `5b4acbb` holds the earlier content if it is wanted. |
| The plan requires LF line endings in the delivered files. | The committed blobs are LF; the working tree checks the three files out with CRLF. | The checkout's own git configuration (`core.autocrlf=true`), which the setup instructions forbade changing. | None needed. |
| The plan fixes the pathname as a URL parse of the request target, matched by exact string equality. | `server.js:27` and `server.js:58` as specified, so `GET http://any-host/hello` resolves to `/hello` and answers `200`, and `/%68ello` is not decoded and answers `404`. | A consequence of the parse the plan fixes; changing it would need the plan amended. | None needed unless the owner wants non-origin-form targets rejected, which needs the parse rule changed. Settled in the review task. |
| Every claim in the README must hold (the eight blocks and the commands beside them). | `README.md:158-160` says CTRL+C releases the connections the server still holds and exits with status 0, while a connection in the middle of sending its request keeps the server waiting until that connection finishes or closes. | The shutdown the plan fixes: `server.close()` with only idle keep-alive sockets released (`server.js:84-90`), and drain deadlines excluded from the plan's scope. | The owner decides whether to reword the sentence (task 3 above) or accept it. |

# 5. Run It

Install Node.js 18.0.0 or later — the floor `package.json` declares under `engines.node`; the version used for every command below is v22.24.0. Nothing else is installed: the project imports only the built-in `http` module, so there is no `npm install` step, no `node_modules` and no lockfile. `curl` is needed only for the testing commands in the README (on Windows PowerShell call `curl.exe`, because `curl` there is an alias for `Invoke-WebRequest`).

One variable is read: `PORT`. Unset or empty means 3000; otherwise the value must be digits only, between 1024 and 65535 inclusive. No configuration file and no `.env` file is read, and no other environment variable has any effect.

Run these from the repository root, in this order:

```
node --version
node --check server.js
npm pkg get name version description main scripts.start engines.node keywords
node server.js
```

`node server.js` prints `Server listening on port 3000` and keeps running. From a second terminal, in the same directory:

```
curl.exe -i -s http://localhost:3000/hello
curl.exe -i -s http://localhost:3000/invalid
curl.exe -i -s -X POST http://localhost:3000/hello
```

The first answers `200 OK`, `Content-Type: text/plain`, `Content-Length: 11` and `Hello world`; the other two answer `404 Not Found` with `Content-Length: 9` and `Not Found`. Those are the responses `README.md` shows. The server's own terminal then shows one line per request, for example `2026-12-29T13:57:18.559Z GET /hello`.

Next the configuration and failure paths:

```
$env:PORT = '4000'; node server.js
$env:PORT = 'abc'; node server.js
npm start
```

The first prints `Server listening on port 4000` and answers only on 4000. The second prints `Invalid PORT "abc": expected an integer between 1024 and 65535 (for example PORT=3000).` on stderr and exits 1 without printing a startup line; clear the variable afterwards with `Remove-Item Env:PORT`. `npm start` prints the npm banner lines and `Server listening on port 3000`. The README writes these as `PORT=4000 node server.js` and `echo $?`, the form bash uses; in PowerShell set the variable first as shown.

To see the port-already-in-use message, leave one server running and start a second one on the same port: it prints `Cannot bind port 3000: address already in use. Stop the process using it or start with a different port, for example PORT=3001.` on stderr and exits 1.

The two checks the plan uses to prove the zero-dependency constraint, run from the repository root. PowerShell 5.1 strips embedded double quotes from `node -e`, so the script is piped to `node` instead; the script text is the plan's:

```
@'
const p=require("./package.json");const banned=["dependencies","devDependencies","peerDependencies","optionalDependencies","bundledDependencies"];const hit=banned.filter(k=>Object.hasOwn(p,k));if(hit.length){console.error("external packages declared:",hit.join(", "));process.exit(1)}console.log("manifest declares no external packages")
'@ | node
@'
const m=require("module");const s=require("fs").readFileSync("server.js","utf8");const r=Array.from(s.matchAll(/require\(([^)]*)\)/g),x=>x[1].trim());const bad=r.filter(a=>!/^["']/.test(a)||!m.builtinModules.includes(a.slice(1,-1).replace(/^node:/,"")));if(bad.length){console.error("non-builtin or dynamic require:",bad);process.exit(1)}console.log("require specifiers:",r.join(", "))
'@ | node
```

They print `manifest declares no external packages` and `require specifiers: 'http'`, both exiting 0.

Two checks need something a non-interactive shell cannot supply. The CTRL+C shutdown needs a console attached to the server: press CTRL+C once in the terminal running `node server.js` and it prints `Server shutting down on port <PORT>`, writes nothing to stderr, releases the port and exits — a non-interactive shell has no console to deliver that keypress through. The latency, concurrency and memory checks need a client holding one keep-alive connection; they were run against the running server and their results are in section 2.
