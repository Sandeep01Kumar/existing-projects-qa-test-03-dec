# 1. Executive Summary

## 1.1 Project Overview

`hello_world` is a single-file Node.js service: a 14-line CommonJS HTTP server bound to `127.0.0.1:3000` that answers every path — routed or not — with HTTP `200`, `Content-Type: text/plain` and the 14-byte body `Hello, World!\n`. It has no dependencies, test runner or build step, and sits beside inert root entries that no code path reads. This project produced the one-page QA assessment of that service — the response it returns, the coverage it lacks and the error paths left untested — from observed runtime behaviour, changing nothing else in the repository.

## 1.2 Completion Status

All 20 plan requirements are delivered and verified. 8.5 of the 10.0 hours in scope are complete; the remaining 1.5 hours are path-to-production steps, not unfinished delivery.

**Calculation:** 8.5 completed ÷ (8.5 completed + 1.5 remaining) × 100 = **85.0% complete**.

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Completion — 85% Complete
    "Completed Work (8.5h)" : 8.5
    "Remaining Work (1.5h)" : 1.5
```

| Metric | Value |
|---|---|
| Total Hours | 10.0 |
| Completed Hours (Baseline: Human with agentic-assist) | 8.5 |
| Remaining Hours | 1.5 |
| Completion | 85.0% |

## 1.3 Key Accomplishments

- Served-response contract confirmed live: `200`, `text/plain`, `Content-Length: 14`, body `Hello, World!` plus a newline.
- Startup and readiness captured: the startup line on stdout, nothing on stderr.
- Routing established: an unrouted path gets the identical response, so no not-found branch exists.
- Port conflict exercised end to end: exit 1 with the `EADDRINUSE` diagnostic and no orphan process.
- Coverage gap documented: no test file, runner, coverage tool, lint or CI workflow, and no dependencies.
- Error-path inventory delivered: five bullets, two exercised with their evidence, three reasoned.
- Single-file delivery with every existing repository file byte-identical and the environment left as found.

## 1.4 Critical Unresolved Issues

0 of 20 plan requirements remain open; 3 of 3 requested questions are answered. Five items remain open in the repository — four defects the assessment flags without fixing, plus one documentation portability gap.

| Issue | Impact | Owner | ETA |
|---|---|---|---|
| No automated test coverage; the `test` script is npm's placeholder and exits 1 | Every future change to `server.js` ships unguarded; any regression is silent | Repository owner | 1–2 days |
| No `'error'` listener on `server.listen` | A bind failure terminates the process (exit 1) instead of reporting; a misconfigured port becomes a crash loop under a supervisor | Repository owner | 0.5 day |
| No `SIGINT`/`SIGTERM` handler | Termination is abrupt, in-flight requests are dropped and no shutdown output is produced | Repository owner | 0.5 day |
| `package.json` `main` names `index.js`, which does not exist, and there is no `start` script | `require('hello_world')` and `npm start` fail; `node server.js` is the only entry point | Repository owner | 1 hour |
| The two documented request commands are host-specific (`curl.exe`, `-o NUL`) | A reader on a POSIX shell cannot reproduce them verbatim and may distrust the captured output | Repository owner | 0.5 hour |

## 1.5 Access Issues

No credential, permission or third-party-API access issue exists; one shared-resource constraint applies.

| System/Resource | Type of Access | Issue Description | Resolution Status | Owner |
|---|---|---|---|---|
| TCP `127.0.0.1:3000` | Local loopback port, hardcoded at `server.js:3-4` | The port cannot be partitioned per checkout, so concurrent runs contend for it and a foreign listener can answer a request intended for your own instance | Mitigated — start the process, confirm the listening PID equals the started PID, then request; retry with backoff if the port is held | Developer running the check |

## 1.6 Recommended Next Steps

1. **[High]** Accept the assessment as the repository's quality record, confirming the served contract and the four flagged defects (1.0 hour).
2. **[Medium]** Replace the placeholder `test` script with a runner and one HTTP assertion of the served contract.
3. **[Medium]** Add a CI workflow that runs that gate on every change.
4. **[Medium]** Install a server `'error'` listener and a shutdown handler.
5. **[Low]** Add a platform note beside the two documented commands, and point `main` at `server.js`.

# 2. Project Hours Breakdown

## 2.1 Completed Work Detail

Every row traces to requirements stated in the plan; the descriptions record the state the work was delivered in.

| Component | Hours | Description |
|---|---|---|
| Response-path verification | 2.0 | Startup and readiness, the `GET /` status line, headers and byte-exact body, and the unrouted-path result, each captured on an instance whose listening PID was confirmed against the PID started (plan: response confirmation from a running process, startup evidence, routing result, evidence discipline). |
| Error-path verification | 1.5 | The port-conflict check and the package-test-script check executed once each with exit status and messages recorded, and the three excluded error classes recorded with the reason each stays untested (plan: two representative checks, the rest noted as untested, teardown not dependent on tools the host lacks). |
| Coverage and inventory analysis | 1.5 | The test surface, the absent runner, coverage tool, lint and CI, the empty dependency tree and lockfile, the dangling `main`, and the inert root entries (plan: coverage finding and the exclusion of runtime-owned error classes). |
| Deliverable authoring | 2.0 | The one-page report written to the required content blocks, per-block bullet bounds and single-sentence declarative voice, with the runtime line naming the installed version and no other (plan: block contents, bounds, forbidden-structure exclusions). |
| Accuracy and wording refinement | 1.0 | Every documented value re-derived against the tree and the captures, the coverage claim worded so it stays true of the delivered tree, and the command labels written in the form that reproduces the captured output (plan: evidence discipline, no rule text cited). |
| Environment hygiene and single-file delta | 0.5 | Teardown and port release, byte-identical read-only authorities, no dependency, lockfile or `engines` change, and read-only execution of the server (plan: environment left as found, single new path). |
| **Total** | **8.5** | |

## 2.2 Remaining Work Detail

Both rows are path-to-production steps; no plan requirement is outstanding.

| Category | Hours | Priority |
|---|---|---|
| Human acceptance of the delivered assessment as the repository's quality record (path-to-production) | 1.0 | Medium |
| Cross-platform restatement of the two documented commands and of the delivery host's toolchain assumption (path-to-production) | 0.5 | Low |
| **Total** | **1.5** | |

Section 2.1 (8.5 hours) plus Section 2.2 (1.5 hours) equals the 10.0 Total Hours in Section 1.2, and 8.5 ÷ 10.0 = 85.0% complete.

# 3. Test Results

The project configures no test framework, so the verification surface is the check set executed directly against the installed runtime (`node v22.23.5`, `npm 10.9.9`, `curl 8.21.0`) on the delivered tree. Every row below was executed and its result observed.

| Area / Category | Framework | Tests | Passed | Failed | Coverage | What This Proves |
|---|---|---|---|---|---|---|
| Static syntax check of the server | `node --check` (there is no build step) | 1 | 1 | 0 | 100% of the tree's only `.js` file parses | `server.js` loads cleanly, so every response claim rests on runnable code. |
| Startup and readiness | `node` with stdout/stderr redirected, plus a PID-ownership check | 1 | 1 | 0 | n/a — process-level check | The service reaches readiness by printing its startup line on stdout and writing nothing to stderr. |
| Served-response contract, `GET /` | `curl.exe -s -i` plus a byte dump of the body | 1 | 1 | 0 | n/a — direct request, no instrumented coverage | Every request the handler can serve returns `200`, `text/plain` and the 14-byte `Hello, World!\n` body. |
| Routing behaviour, `GET /health` | `curl.exe` status/size probe | 1 | 1 | 0 | n/a — direct request | The handler ignores the path, so an unrouted request gets the identical response and no not-found branch exists. |
| Bind-failure lifecycle | Second `node` instance via `cmd /c` with `$LASTEXITCODE` | 1 | 1 | 0 | n/a — failure check | A port conflict exits 1, writes the `EADDRINUSE` diagnostic to stderr and leaves no orphan process. |
| Package test entry point | `npm test` | 1 | 1 | 0 | 0% — the script executes no assertion | The package's only test script is npm's placeholder: it prints a message, exits 1 and exercises nothing. |
| Automated regression suite | None configured | 0 | 0 | 0 | 0% of the server's behaviour | Nothing automatic guards `server.js`; the six checks above are the entire verification of it. |

**Not Covered**

- **Automated regression of any kind.** No unit, integration or end-to-end suite exists, so none of the checks above re-runs when the server changes. This is the finding the assessment exists to record.
- **Signal-driven shutdown.** `SIGINT`/`SIGTERM` handling is untested: no handler is installed, and the only stop performed was teardown, which exercised nothing and produced no shutdown output.
- **`EACCES` on bind and any server `'error'` event other than the bind failure.** Neither was provoked; the bind failure is the only evidence of the unhandled-event path, and no `'error'` listener exists to change it.
- **Requests other than two `GET`s.** Non-`GET` methods, request bodies, malformed or oversized requests, percent-encoded and traversal-shaped paths, and any path beyond `/` and `/health` are unexercised.
- **Load, concurrency and performance.** Throughput, latency and connection-reuse behaviour were not measured.
- **A second Node version.** Not attempted, by design: the plan fixes one runtime, so behaviour on any other Node line is unknown.
- **The inert root entries.** `LoginTest.java` cannot compile and `test.txt.txt` is empty; they were confirmed unchanged, not exercised. `index.js` and any CI or lint configuration were confirmed absent rather than verified working.
- **Runtime-owned failure classes.** Module-load failure, HTTP-parser rejections and runtime aborts belong to the runtime and were neither provoked nor claimed.

# 4. Runtime Validation & UI Verification

Every line below was driven against the real service on the installed runtime; the status reflects what was observed.

- ✅ **Startup and readiness** — `node server.js` printed `Server running at http://127.0.0.1:3000/` on stdout within about a second with 0 bytes on stderr, and the PID started was the PID owning port 3000.
- ✅ **Primary request, `GET /`** — `HTTP/1.1 200 OK`, `Content-Type: text/plain`, `Content-Length: 14`, body `Hello, World!` with a trailing newline (bytes `72,101,108,108,111,44,32,87,111,114,108,100,33,10`).
- ✅ **Unrouted request, `GET /health`** — `200 14`, byte-identical to the response for `/`; no 404, no redirect, no error envelope, and no header echoing request-controlled input.
- ✅ **Bind-failure path** — a second instance on the held port exited 1 within about 100 ms, wrote a 648-byte stderr diagnostic naming `EADDRINUSE` with `code`, `errno`, `syscall`, `address` and `port`, and left no orphan process while the serving instance kept the port.
- ✅ **Package test entry point** — `npm test` exited 1 after printing `> hello_world@1.0.0 test` and `Error: no test specified`; no runner, harness or assertion process was started and nothing in the tree changed.
- ✅ **Teardown and port release** — stopping the owning PID left no listener, the connection probe returned `000`, and `git status --porcelain` stayed empty.
- ⚠ **Partial — signal-driven shutdown** — no `SIGINT`/`SIGTERM` handler is installed, so the process was terminated abruptly; there is no shutdown behaviour to observe beyond its absence.
- ⚠ **Partial — error classes beyond bind** — `EACCES` on bind and any other server `'error'` event were never exercised, so their behaviour is unverified.
- ✅ **External integrations: none exist** — the service makes no outbound call, opens no database, cache or queue connection and consumes no third-party API, so there is no integration to drive.
- ✅ **UI surface: none exists** — the service returns fixed `text/plain` with no markup, stylesheet, script or client asset, so no screen, route or flow could be rendered or interacted with, and no browser check applies.

No flow failed. Nothing outside this list was driven at runtime: non-`GET` methods, request bodies, malformed or oversized requests, concurrent load and a second Node version were never exercised, and no user interface exists to verify.

# 5. Compliance & Quality Review

## 5.1 Compliance Matrix

No user-specified rules were provided for this project, so the benchmark column cites the plan's own directives and standard engineering practice for a read-only assessment.

| Deliverable | Quality / Compliance Benchmark | Status | Evidence |
|---|---|---|---|
| `QA_REPORT.md` at the repository root | Single new path, nothing else created, updated or deleted | ✅ Pass | `git diff --name-status 5b4acbb..HEAD` = `A QA_REPORT.md` only |
| Response finding | Confirmed from a running process, not from reading the source | ✅ Pass | `QA_REPORT.md:5-6`; reproduced against a live PID-verified instance |
| Served-wording statement | Byte-exact body stated, difference from the requested phrasing noted, newline visible | ✅ Pass | `QA_REPORT.md:7` (byte list ending `33,10`) |
| Coverage finding | Absent coverage stated against the manifest and the file listing, no percentage invented | ✅ Pass | `QA_REPORT.md:12-15`; `package.json:5-8`; zero lockfile packages |
| Error-path inventory | Every condition the server produces accounted for; exactly two exercised; a reason for each other | ✅ Pass | `QA_REPORT.md:19-23`; `server.js:12-14` |
| Runtime-owned failure classes | Excluded from the deliverable, as the plan's error-path record directs | ✅ Pass | No occurrence of module-load, parser, payload, abort, auth or TLS classes in the report |
| Content blocks and bounds | Three blocks of 3–4, 3–4 and exactly 5 bullets plus one runtime line; one page or less | ✅ Pass | Measured 4 / 4 / 5 bullets, 1 runtime line, 25 lines, 2504 bytes |
| Excluded structures | No severity model or rating, finding identifiers, remediation register, audit skeleton, command catalogue or output appendix | ✅ Pass | No tables, fences, identifier or severity language; five commands, one occurrence each |
| Read-only discipline | No tracked file modified or deleted, including the inert root entries | ✅ Pass | All seven authorities and inert entries byte-identical to base |
| Dependency state | No dependency, devDependency, `engines` field or lockfile entry; no install executed | ✅ Pass | Both manifests byte-identical; no `node_modules`; zero `"node_modules/"` entries |
| Runtime discipline | One installed runtime, one pass of the check set, no second version installed or cross-checked | ✅ Pass | Runtime line names `v22.23.5` and no other version tested; no `.nvmrc` or `engines` field |
| Evidence discipline | Every value traceable to a capture or a file; environment left as found | ✅ Pass | Every documented value re-derived; teardown leaves `000` and no listener, tree clean |

## 5.2 AAP & Rule Divergences and Gaps

No user rules exist for this project — the plan records "No user rules provided" and the environment instructions are "None provided" — so no rule departure is possible. Three departures from the plan's own wording were taken; all are non-blocking, and none changes a finding, a value or a completion estimate.

| What the AAP/Rule Required | What Was Delivered Instead | Why It Diverged | Impact | Remediation |
|---|---|---|---|---|
| Plan's check set (§0.10.3) wrote the two request commands as `curl -s -i …` and `curl -s -o /dev/null …` | `QA_REPORT.md:6,8` label both invocations `curl.exe` and use `-o NUL` | PowerShell 5.1 resolves bare `curl` to the `Invoke-WebRequest` alias, so the plan's literal token raises a parameter-binding error instead of producing the quoted output; naming the binary is what makes the evidence reproducible in the shell that produced it | None on the findings: the check identity and every quoted value are unchanged; a reader on a POSIX shell must substitute `curl` and `/dev/null` | One-line platform note beside the commands, covered by the 0.5-hour row in Section 2.2 |
| Plan's tooling record (§0.4.2, §0.10.1) and teardown procedure (§0.10.2) name a Linux host — node at `/usr/bin/node`, npm 11.21.3, curl 8.5.0, `pgrep -af 'node server.js'` — and require a `SIGTERM` to the process PID | The run used the host's own tools: node `v22.23.5` at `C:\Program Files\nodejs\node.exe`, npm 10.9.9, curl 8.21.0, termination by `Stop-Process` on the owning PID, and release confirmed by `Get-NetTCPConnection` plus a refused connection. `QA_REPORT.md:23` states the observed stop rather than asserting that a POSIX signal arrived | The host is Windows: it has no POSIX signal delivery and no `pgrep`, and the plan's recorded tool versions belong to a different environment | None on the findings: the required facts hold — no handler is installed, termination is abrupt, and the stop was teardown rather than a test. The only tool value the report carries (Node `v22.23.5`) is exact | Restate the plan's tool record against the delivery environment; no repository change follows, and the restatement shares the 0.5-hour row in Section 2.2 |
| Plan expected `git status --porcelain` to list the new report as an untracked path (§0.8.3, §0.5.2 step 6, §0.1.2) | The report is committed, so the working tree is clean and the single-file delta is observable only across commits: `A QA_REPORT.md` against `5b4acbb` | Committing every change is mandatory in this delivery, and un-tracking a committed file would register a deletion of a tracked path — breaking the very invariant the assertion protects | None: the invariant holds precisely — only `QA_REPORT.md` differs from the base commit, and every other file is byte-identical | None required |

**Command spellings (D1) — needs a small human decision.** The two documented requests are the whole evidence base of the response finding, so a reader who copies `curl.exe` into a POSIX shell will get "command not found" and may conclude the capture was invented. The alternative — reproducing the plan's `curl` literally — was rejected because on this host that command raises `Missing an argument for parameter 'SessionVariable'` and produces no response at all, which would have falsified the evidence rather than recorded it. The delivered form is the one that reproduces `HTTP/1.1 200 OK`, `Content-Type: text/plain`, `Content-Length: 14` and `200 14` exactly (`QA_REPORT.md:6,8`). A one-line note stating that the capture came from PowerShell 5.1 with `curl.exe` and `-o NUL` closes the gap for any future reader.

**Host toolchain and teardown (D2) — needs a record correction, not code.** The plan's tool inventory and teardown procedure describe a Linux host, and this delivery ran on Windows. No repository file carries an npm, curl or `pgrep` value, and the deliverable states only the Node version, which is exact, so nothing the reader can open is wrong. The observable consequence is confined to one bullet: `QA_REPORT.md:23` describes the stop that actually happened — no shutdown output, and the stop was teardown rather than a test — instead of claiming a POSIX `SIGTERM` reached the process. Whoever maintains the plan should restate its tool inventory against the delivery environment; no code change follows from it, and Section 2.2 carries the restatement in the same 0.5-hour row as the command note.

# 6. Risk Assessment

These are forward-looking risks in the service the assessment describes; the defects it flags are recorded in Section 1.4 and are not repeated here.

| Risk | Category | Severity | Probability | Mitigation | Status |
|---|---|---|---|---|---|
| Zero automated coverage: any change to `server.js` ships unguarded and a regression is silent | Technical | High | High | Replace the placeholder test script with a runner plus one HTTP assertion of the served contract | Open — not addressable within this plan's scope |
| No usable quality gate: `npm test` exits 1, so a pipeline that enforces it fails every build and one that ignores it reports green having run zero assertions | Operational | High | High | Make the test script real, then add a CI workflow that runs it on every change | Open |
| No `'error'` listener on `server.listen`: a bind failure terminates the process with exit 1 and no retry, so a misconfigured port becomes a crash loop under a supervisor | Operational | Medium | High | Install an `'error'` handler that logs and exits with a clear status, or retries with backoff | Open |
| No `SIGINT`/`SIGTERM` handler: termination is abrupt and in-flight requests are dropped with no drain or shutdown output | Operational | Medium | Medium | Register a signal handler that stops accepting connections and closes the server | Open |
| Host and port hardcoded to `127.0.0.1:3000` (`server.js:3-4`): one instance per host, no container or multi-instance deployment, and any port conflict is fatal | Integration | Medium | High | Make host and port configurable through environment variables with the current values as defaults | Open |
| `package.json` `main` names an absent `index.js` and there is no `start` script: `require('hello_world')` and `npm start` both fail | Integration | Medium | High | Point `main` at `server.js` or add a `start` script | Open |
| Unexercised failure classes: `EACCES` on bind, non-bind `'error'` events and signal-driven shutdown were never provoked, so their behaviour is unknown | Technical | Low | Medium | Cover them in the test suite once a runner exists, starting with the bind-failure assertion already proven manually | Open |
| The service has no authentication, TLS or input handling and binds loopback only; binding it to a non-loopback interface as-is would expose an unauthenticated plain-text endpoint | Security | Medium | Low | Keep the loopback binding until an identity layer and TLS are designed; treat any interface change as a security review item | Accepted as-is |

These mitigations are advisory and outside the plan's scope, which forbids tests, CI, lint, dependencies and any edit to the authority files; they are therefore not counted in the Section 2.2 hours, which cover path-to-production steps only.

# 7. Visual Project Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Hours Breakdown
    "Completed Work (8.5h)" : 8.5
    "Remaining Work (1.5h)" : 1.5
```

**Remaining hours by category**

| Category | Hours | Priority |
|---|---|---|
| Human acceptance of the delivered assessment as the repository's quality record | 1.0 | Medium |
| Cross-platform restatement of the two documented commands and of the delivery host's toolchain assumption | 0.5 | Low |
| **Total** | **1.5** | |

**Plan requirements by status**

| Status | Requirements | Share of scoped work |
|---|---|---|
| Completed | 20 | 8.5 of 10.0 hours |
| Partially completed | 0 | — |
| Not started | 0 | — |
| Path-to-production steps still open | 2 | 1.5 of 10.0 hours |

# 8. Summary & Recommendations

The project delivered its single objective: a one-page QA assessment of the `hello_world` Node.js service, written from observed runtime behaviour and changing nothing else in the repository. All 20 plan requirements are complete and verified, and the project stands at **85.0% complete** — 8.5 of 10.0 hours — with the remaining 1.5 hours being path-to-production steps rather than unfinished scope. The delivered report is 25 lines at the repository root; the only difference from the base commit is that one added file, and every existing file, manifest and inert root entry is byte-identical.

What the assessment establishes is now the repository's evidence base for three questions. The service was confirmed to answer `HTTP/1.1 200 OK` with `Content-Type: text/plain` and the byte-exact 14-byte body `Hello, World!` followed by a newline, from a running process rather than from reading the source; an unrouted path returns the identical response, so no not-found behaviour exists to test. Automated coverage is absent in every sense — no test file exercises the server, the `test` script is npm's placeholder that prints a message and exits 1, `main` points at an `index.js` that does not exist, and no runner, coverage tool, lint or CI workflow is configured. Of the five error conditions the server itself produces, two were exercised end to end — the port conflict (exit 1 with the `EADDRINUSE` diagnostic) and the package test script (exit 1) — and three carry a stated reason for staying untested.

The critical path to production is short and entirely documentary. A human must accept the assessment as the repository's quality record (1.0 hour), and the two documented request commands need a one-line platform note, alongside a restatement of the host toolchain assumption, so a reader on a POSIX shell substitutes `curl` and `/dev/null` instead of distrusting the capture (0.5 hour). Nothing else in plan scope is outstanding; there is no code to write, no dependency to add and no environment to provision.

Production readiness differs sharply between the artefact and the service it describes. The delivered assessment is ready: every value it states reproduces on the installed runtime, it executes nothing, and it references no external state. The service itself is not ready for anything beyond local use, and the assessment says so by flagging, without fixing, the gaps the plan forbids touching: no automated coverage, no usable quality gate, no `'error'` listener, no shutdown handler, a dangling `main` and no route differentiation. The single largest factor is the absent test suite — nothing will catch a regression in the one behaviour this service exists to provide.

Recommended sequence for the repository owner: accept the assessment, then replace the placeholder test script with a runner and one HTTP assertion of the served contract, add a CI workflow that runs it, install the `'error'` and shutdown handlers, and make host and port configurable. Those measures sit outside the plan's immutability scope and are therefore advisory — not part of the completion figure above — and together they would turn a manually verified service into one whose contract is defended on every change.

# 9. Development Guide

Every command below was executed on the delivered tree in PowerShell 5.1 from the repository root. Write capture files to a directory outside the checkout so the tree stays clean.

## 9.1 System Prerequisites

| Requirement | Verified value | Notes |
|---|---|---|
| Windows with PowerShell 5.1 | PowerShell 5.1 (Windows Server 2025) | `&&` and `\|\|` are not available; chain with `;` and test `$LASTEXITCODE` |
| Node.js | `node --version` → `v22.23.5` | The only runtime the checks were made on; nothing pins a version |
| npm | `npm --version` → `10.9.9` | Used only to invoke the package's `test` script |
| curl | `curl.exe --version` → `curl 8.21.0 (Windows)` | Call `curl.exe`, never bare `curl` — see 9.8 |
| Git | `git --version` | Needed only to confirm the tree is unchanged |

## 9.2 Environment Setup and Dependencies

There is nothing to install. `package.json` declares no dependencies, `package-lock.json` holds only the root entry, and there is no `node_modules` directory, so **do not run `npm install`** — it is unnecessary and modifies the manifests.

```powershell
Set-Location <path-to-repository-root>
node --version
npm --version
Test-Path node_modules     # expected False
```

## 9.3 Static Check

There is no build or compile step; the syntax check is the whole build gate.

```powershell
node --check server.js     # exit 0, no output
```

## 9.4 Start the Service

The server binds `127.0.0.1:3000`, both hardcoded at `server.js:3-4`. Start it with its streams captured outside the checkout, then confirm the process you started is the process owning the port — the port is machine-global, so a foreign listener could otherwise answer your requests.

```powershell
$scratch = "$env:TEMP\hello-capture"; New-Item -ItemType Directory -Force -Path $scratch | Out-Null
$p = Start-Process node -ArgumentList 'server.js' -WorkingDirectory (Get-Location).Path -PassThru -NoNewWindow `
        -RedirectStandardOutput "$scratch\srv.out.log" -RedirectStandardError "$scratch\srv.err.log"
Start-Sleep -Seconds 1
Get-Content "$scratch\srv.out.log"                      # Server running at http://127.0.0.1:3000/
"started=$($p.Id) owning=$((Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess)"
```

The two PID values must match, and `(Get-Item "$scratch\srv.err.log").Length` must be `0`.

## 9.5 Verify the Served Contract

```powershell
curl.exe -s -i --max-time 5 http://127.0.0.1:3000/
# HTTP/1.1 200 OK / Content-Type: text/plain / Content-Length: 14 / then the body Hello, World!

curl.exe -s -o NUL -w "%{http_code} %{size_download}" --max-time 5 http://127.0.0.1:3000/          # 200 14
curl.exe -s -o NUL -w "%{http_code} %{size_download}" --max-time 5 http://127.0.0.1:3000/health   # 200 14

curl.exe -s --max-time 5 -o "$scratch\body.bin" http://127.0.0.1:3000/
[System.IO.File]::ReadAllBytes("$scratch\body.bin") -join ','
# 72,101,108,108,111,44,32,87,111,114,108,100,33,10   (14 bytes: "Hello, World!" + LF)
```

Expected: `200` with `text/plain` and a 14-byte body for any path, including one the server does not route — the handler never reads the request, so no not-found behaviour exists.

## 9.6 Exercise the Failure Paths

```powershell
# Port conflict: a second instance while the first holds the port. Exit status comes from cmd, not Start-Process.
cmd /c "node server.js > `"$scratch\e1.out.log`" 2> `"$scratch\e1.err.log`""
$LASTEXITCODE                                            # 1
Get-Content "$scratch\e1.err.log" | Select-Object -First 4
# node:events:497 / throw er; // Unhandled 'error' event / (blank) / Error: listen EADDRINUSE: address already in use 127.0.0.1:3000

# Package test entry point: npm's placeholder, so a non-zero exit is the expected result.
cmd /c "npm test"; $LASTEXITCODE                         # 1, printing "Error: no test specified"
```

## 9.7 Stop and Confirm Release

```powershell
$own = (Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue).OwningProcess
if ($own -eq $p.Id) { Stop-Process -Id $own -Force }     # stop only the PID you started
Start-Sleep -Milliseconds 700
curl.exe -s -o NUL -w "%{http_code}" --max-time 3 http://127.0.0.1:3000/   # 000 = connection refused
git status --porcelain                                    # expected empty
```

Never stop a process by image name: other Node processes on the machine may not be yours.

## 9.8 Troubleshooting

| Symptom | Cause | Resolution |
|---|---|---|
| `Error: listen EADDRINUSE: address already in use 127.0.0.1:3000` on start | Another process (often another checkout of this same server) holds the port | Inspect the owning PID with `Get-NetTCPConnection -LocalPort 3000 -State Listen`, wait for it to be released, and retry with backoff. Do not stop a process you did not start. |
| `Invoke-WebRequest : Missing an argument for parameter 'SessionVariable'` | Bare `curl` in PowerShell 5.1 is an alias for `Invoke-WebRequest`, not the curl binary | Call `curl.exe` explicitly, as every command above does. |
| The connection probe returns `000` while the process appears alive | The process lost the port, or the listener was never established | Re-check the owning PID against the PID you started and re-read `srv.err.log`. |
| `$p.ExitCode` is empty after the second instance exits | `Start-Process -PassThru` does not populate `ExitCode` for a process that has already gone on this host | Take the status from `cmd /c "…"` and `$LASTEXITCODE`, as in 9.6. |
| `npm test` exits 1 | By design: the script is npm's placeholder `echo "Error: no test specified" && exit 1` | Expected. It is the documented baseline, not a defect introduced by your change. |
| `npm start` fails | There is no `start` script, and `main` names an absent `index.js` | Run `node server.js`; the assessment flags the dangling `main` and leaves it unfixed by design. |
| `git status` shows changed files after a check run | Captures or editor artefacts were written inside the checkout | Write captures under `$env:TEMP` or another directory outside the repository. |

# 10. Appendices

## A. Command Reference

| Purpose | Command (PowerShell 5.1, from the repository root) |
|---|---|
| Syntax check the server | `node --check server.js` |
| Start the server, capturing streams outside the checkout | `Start-Process node -ArgumentList 'server.js' -WorkingDirectory (Get-Location).Path -PassThru -NoNewWindow -RedirectStandardOutput <out> -RedirectStandardError <err>` |
| Confirm port ownership | `(Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess` |
| Request with full headers | `curl.exe -s -i --max-time 5 http://127.0.0.1:3000/` |
| Request status and body size only | `curl.exe -s -o NUL -w "%{http_code} %{size_download}" --max-time 5 http://127.0.0.1:3000/` |
| Dump the body bytes | `curl.exe -s --max-time 5 -o <file> http://127.0.0.1:3000/` then `[System.IO.File]::ReadAllBytes(<file>) -join ','` |
| Provoke the port conflict and read the exit status | `cmd /c "node server.js > <out> 2> <err>"` then `$LASTEXITCODE` |
| Run the package test entry point | `cmd /c "npm test"` then `$LASTEXITCODE` |
| Stop the instance you started | `Stop-Process -Id <owning-pid> -Force` |
| Prove the port was released | `curl.exe -s -o NUL -w "%{http_code}" --max-time 3 http://127.0.0.1:3000/` → `000` |
| Confirm the tree is unchanged | `git status --porcelain` and `git diff --name-status 5b4acbb..HEAD` |

## B. Port Reference

| Port | Protocol | Binding | Purpose |
|---|---|---|---|
| 3000 | TCP over HTTP | `127.0.0.1` (loopback), hardcoded at `server.js:3-4` | The service's only listener; not configurable, and machine-global, so only one instance runs per host |

## C. Key File Locations

| Path | Role |
|---|---|
| `server.js` | The system under test: 14-line CommonJS HTTP server, executed and never edited |
| `QA_REPORT.md` | The deliverable: the one-page QA assessment (25 lines) |
| `package.json` | Manifest: `main` → absent `index.js`, `scripts.test` = npm placeholder, no dependencies or `engines` |
| `package-lock.json` | Lockfile, version 3, root entry only, zero packages |
| `README.md` | The repository's own note: `test project for backprop integration. Do not touch!` |
| `LoginTest.java` | Inert Java scaffold whose `main` body is the bare identifier `Web`; does not compile |
| `test.txt.txt`, `industry.csv`, `100Pages.pdf`, `demo.jpg`, `sample.doc` | Inert root entries, unchanged |

## D. Technology Versions

| Component | Version observed |
|---|---|
| Node.js | v22.23.5 (installed; the only runtime used, nothing pinned in the repository) |
| npm | 10.9.9 |
| curl | 8.21.0 (Windows, Schannel) |
| PowerShell | 5.1 |
| Lockfile format | `lockfileVersion: 3`, zero resolved packages |
| Application dependencies | None |

## E. Environment Variable Reference

The service reads no environment variable and requires none: the host and port are literals in `server.js:3-4`, no secret or credential is supplied or consumed, and the project ships no `.env` template. Any deployment that needs to change the binding address requires a code change, not configuration.

## F. Developer Tools Guide

| Tool | Use in this project |
|---|---|
| `node --check` | The only static gate: confirms the single `.js` file parses |
| `curl.exe` | The only HTTP client used; must be named with its extension in PowerShell 5.1 |
| `Start-Process … -PassThru -NoNewWindow` | Starts the server with its streams separated so the startup line and any diagnostic can be read independently |
| `cmd /c` + `$LASTEXITCODE` | The reliable way to read a short-lived child's exit status on this host |
| `Get-NetTCPConnection`, `Get-CimInstance Win32_Process` | Confirm which process owns port 3000 and whether any server process remains |
| `git diff --name-status`, `git grep` | Prove the single-file delta and which files reference the server |

## G. Glossary

| Term | Meaning here |
|---|---|
| `Content-Length: 14` | The byte length Node computes for the fixed body `Hello, World!\n` — twelve characters, the comma, the space, the exclamation mark and the newline |
| `EADDRINUSE` | The runtime's bind error when the host and port are already taken; unhandled here, so it terminates the process with exit 1 |
| `EACCES` | The runtime's permission-denied bind error; never provoked in this project |
| Placeholder test script | npm's default `test` command (`echo "Error: no test specified" && exit 1`), which asserts nothing |
| Read-only authority | A repository file the work reads for evidence and must leave byte-identical |
| Teardown | Stopping the process a check started; an operational act, not a test of shutdown behaviour |
