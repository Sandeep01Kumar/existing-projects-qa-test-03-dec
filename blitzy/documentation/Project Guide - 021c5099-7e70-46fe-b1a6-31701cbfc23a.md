# 1. Executive Summary

## 1.1 Project Overview

The repository is a minimal Node.js HTTP service: `server.js` binds `127.0.0.1:3000` and answers every request — any method, any path — with status 200, `Content-Type: text/plain` and the 14-byte body `Hello, World!\n`. It exported nothing and had no test. This project gives it its first suite: `server.test.js`, which starts the server over a loopback socket, asserts `GET /` and `POST /` against status 200 and that exact body, absorbs the asynchronous bind with a bounded retry, and ends the process on the socket it cannot close. `package.json:7` runs it via `npm test`, with no dependency, framework or change to `server.js`.

## 1.2 Completion Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Completion — 81% Complete
    "Completed Work (10.5h)" : 10.5
    "Remaining Work (2.5h)" : 2.5
```

| Metric | Hours |
|---|---|
| Total Hours | 13.0 |
| Completed Hours (Baseline: Human with agentic-assist) | 10.5 |
| Remaining Hours | 2.5 |

10.5 of 13.0 hours are complete — **81%**. The remaining 2.5 hours are one partial requirement (0.5h) and two path-to-production steps (2.0h).

## 1.3 Key Accomplishments

- `server.test.js` created with two cases, four assertions, one retry helper and one lifecycle hook.
- `GET /` verified: status 200 and the exact 14-byte body, newline included.
- `POST /`, `PUT /`, `OPTIONS /` and unmatched paths verified to answer identically.
- `npm test` wired to `node --test server.test.js`; the suite runs with no install step.
- A failing case exits non-zero in every invocation mode, including a failing final case.
- The project stays dependency-free, and `server.js` is byte-identical to the base commit.

## 1.4 Critical Unresolved Issues

Three of the 22 scoped items remain open — the 20 requirements plus two path-to-production steps. None blocks a run today; each needs a human decision.

| Issue | Impact | Owner | ETA |
|---|---|---|---|
| The delivered test file is 43 lines, not the specified 33-line form, because each case records its own failure status — see Section 5.2 | The written specification and the file disagree; a maintainer restoring the literal 33 lines would reintroduce a zero exit status on a failing case | Project maintainer | Next maintenance pass (0.5h) |
| The suite is not yet placed in a pipeline that accounts for its fixed `127.0.0.1:3000` bind | Two concurrent runs on one host cannot both bind the port; the second fails with `EADDRINUSE` instead of judging the code | Build/CI owner | Before the suite becomes a required gate (1.5h) |
| The run preconditions and the working single-case invocation are not documented where developers will look | A developer can lose time to a port collision, or believe a filtered run covered one case when it ran both | Project maintainer | Same maintenance pass (0.5h) |

## 1.5 Access Issues

No access issues identified. The suite needs no credentials, environment variables, service account or registry access; it runs on the installed Node.js runtime against a loopback socket it starts itself.

## 1.6 Recommended Next Steps

1. [High] Serialize the suite in the pipeline so its fixed `127.0.0.1:3000` bind is never contended (1.5h).
2. [Medium] Settle the file shape: keep the failure-status wrapper and restate the specified shape, or restore the literal 33 lines (0.5h).
3. [Medium] Document the free-port precondition, serialized runs and the filtered invocation (0.5h).
4. [Low] Decide how the suite grows when the handler gains headers, methods or paths it does not assert today.
5. [Low] Add a lint or type-check step with the next change set; `node --check` is the only static gate.

# 2. Project Hours Breakdown

Hours are scoped to the work this project set out to deliver and the path-to-production steps attached to it. Every completed row traces to requirements the specification set; every remaining row traces to the one partial requirement or to a step needed before the suite can gate a pipeline.

## 2.1 Completed Work Detail

| Component | Hours | Description |
|---|---|---|
| Root handler smoke suite — two cases, four assertions over a real loopback socket | 3.5 | `server.test.js` requires the unexported server into existence, targets `http://127.0.0.1:3000/`, and asserts status 200 and the exact body `Hello, World!\n` for `GET /` and for `POST /`, with the URL constant and the repeated assertion shape the specification prescribes |
| Bounded-retry bind wait | 1.5 | `send(method)` issues `fetch(url, { method })` and retries a refused socket every 25 ms to a bound of 40 attempts, rethrowing the last error — the asynchronous bind is absorbed without a fixed delay and without handling `EADDRINUSE` |
| Deferred termination and truthful exit status | 2.0 | The single `test.after` hook exits through `setImmediate` once the cases settle, and each case records `process.exitCode = 1` before rethrowing, so a failing run exits non-zero in direct, `--test` and `npm test` invocation, including when only the final case fails |
| `npm test` entry point | 0.5 | `package.json:7` replaced the placeholder script with `node --test server.test.js`; no other field, formatting or key was touched |
| Scope containment and byte-identity of the server under test | 0.5 | Confirmed `server.js` is unchanged and the change set is exactly the test file plus the manifest line — no dependency, lockfile write, configuration artifact or third path |
| Verification of the suite, its failure direction and its runtime preconditions | 2.0 | Ran both documented commands, zero-configuration discovery, a filtered single-case run, injected failures in the first and final position, a held port, a 300 ms late bind and a server that never binds |
| Quality posture: dependency-free, coverage-free, no rule conflicts | 0.5 | Confirmed no package or coverage tooling was added, no extra case or assertion layer was introduced, and no user-supplied rules were in force for this project |
| **Total** | **10.5** | Completed hours, matching the Completed Hours value in Section 1.2 |

## 2.2 Remaining Work Detail

| Category | Hours | Priority |
|---|---|---|
| Reconcile the delivered test file's shape with the specified 33-line form — keep the per-case failure-status wrapper and restate the shape, or restore the literal block and accept a zero exit status on a failing direct run | 0.5 | Medium |
| Path-to-production: place the suite in a pipeline that serializes the fixed `127.0.0.1:3000` bind — one job at a time or one runner per host — and state the fail-fast semantics of a bind failure | 1.5 | High |
| Path-to-production: document the run preconditions and the working single-case invocation for developers | 0.5 | Medium |
| **Total** | **2.5** | Remaining hours, matching the Remaining Hours value in Section 1.2 |

# 3. Test Results

Every count below comes from a run of this repository's own suite, executed from the repository root on Node.js v22.23.5. Coverage is not measured anywhere in this project: no coverage tool, threshold or coverage output exists, and none may be added.

| Area / Category | Framework | Tests | Passed | Failed | Coverage | What This Proves |
|---|---|---|---|---|---|---|
| Root handler contract — `node --test server.test.js` | `node:test` + `node:assert/strict` | 2 | 2 | 0 | Not measured | The service answers `GET /` and `POST /` with status 200 and the exact 14-byte body, and the run ends by itself with exit 0 |
| Manifest entry point — `npm test` | `node:test` via the package script | 2 | 2 | 0 | Not measured | The script in the manifest runs the suite it names, with the same verdict and exit 0 from a clean checkout and no install |
| Discovery and selection — bare `node --test`, then one case filtered by name | `node:test` | 3 | 3 | 0 | Not measured | The file is found by the default `*.test.js` pattern with no configuration, and either case passes in isolation on a cold bind |
| Failure direction — final case fails (injected on a copy outside the checkout) | `node:test` | 2 | 1 | 1 | Not measured | A wrong expected body in the last position appears as `not ok 2` with the assertion diff and exits non-zero; the deferred exit masks nothing |
| Failure direction — first case fails (injected on a copy outside the checkout) | `node:test` | 2 | 1 | 1 | Not measured | A failure in the first position also fails and exits non-zero, so the verdict is not derived from the last case alone |
| Busy-port precondition — `127.0.0.1:3000` held by another process | `node:test` via the package script | 1 | 0 | 1 | Not measured | A taken port fails the run loudly (`EADDRINUSE`, `exitCode: 7`) instead of passing or hanging; no retry is attempted |
| Bind-timing bounds — 300 ms late bind, then a server that never binds | `node:test` | 4 | 2 | 2 | Not measured | The bounded retry absorbs a slow bind, and a socket that never accepts exhausts the bound and fails within seconds rather than hanging |
| **Total** | — | **16** | **11** | **5** | Not measured | The five failures are the deliberately injected and precondition probes described above, not failures of the delivered suite |

**Not Covered.** The following were delivered or exist but are exercised by no test, and should be checked by hand before release:

- **Response headers** — `Content-Type: text/plain` is set by the server and no test asserts it, so a header regression passes the suite.
- **Methods and paths beyond the two asserted** — `PUT`, `DELETE`, `OPTIONS`, unmatched paths and query strings were probed out of band and answered identically, but nothing in the suite covers them; a method- or path-specific regression would pass.
- **Any future branch in the handler** — a 404 path, a different status or an error handler would be untested; the suite pins two outcomes of a branch-free handler.
- **Concurrency and load** — no test issues concurrent requests to the suite's own listener, and nothing measures behaviour under a slow or idle client (the HTTP client carries no explicit timeout).
- **Static quality beyond parsing** — `node --check` is the only static gate; there is no lint, type-check or coverage step, so style, dead code and coverage drift are unverified.
- **Retry success inside the suite** — the retry helper's absorbing behaviour is proven only by the late-bind probe, not by a case of its own.

# 4. Runtime Validation & UI Verification

The project has no browser or graphical surface — it is one HTTP listener with no HTML — so runtime validation was carried out against the socket and the process lifecycle.

- ✅ **Manifest gate** — `npm test` runs the suite from `package.json`, prints `# tests 2 # pass 2 # fail 0` and exits 0 in about 126 ms, unattended, with no install step.
- ✅ **Direct and discovered runs** — `node --test server.test.js` and bare `node --test` each pass 2 of 2 and exit 0 in about 123 ms, leaving no listener behind.
- ✅ **Application start-up** — `node server.js` binds `127.0.0.1:3000`, writes exactly one banner line to stdout and nothing to stderr.
- ✅ **`GET /`** — `HTTP/1.1 200 OK`, `Content-Type: text/plain`, `Content-Length: 14`, body hex ending `0A` (`Hello, World!` plus a single line feed).
- ✅ **`POST /`** — the identical status, headers and 14 bytes; the body is byte-for-byte equal to the GET body.
- ✅ **Other methods and unmatched paths** — `PUT /`, `OPTIONS /` and `/nope` answered identically to `GET /`, confirming the handler inspects neither request method nor path.
- ✅ **Failure path** — a wrong expected body exits non-zero in both invocation modes, with the expected/actual diff naming the trailing newline.
- ✅ **Busy-port path** — with another process holding `127.0.0.1:3000`, the run exits 1 naming `EADDRINUSE` (`exitCode: 7`), and a rerun after the port is freed passes 2 of 2.
- ✅ **Bind-timing paths** — a 300 ms delayed bind was absorbed by the retry loop (first case 331 ms, exit 0); a server that never binds failed both cases with `fetch failed` in about 2.6 s.
- ⚠ **Single-case selection through npm** — `npm test -- --test-name-pattern GET` exits 0 but runs both cases, because npm forwards the flag after the file positional where Node does not apply it; only `node --test --test-name-pattern "GET / responds" server.test.js` filters to one case.

**Never exercised at runtime:** response headers (nothing asserts them), methods and paths beyond the ad-hoc probes above (no assertion covers them), concurrent clients against this suite, any binding other than loopback, and any browser, mobile or desktop interface — the project exposes none.

# 5. Compliance & Quality Review

This section states where each deliverable stands now, against the specification's own wording and the quality benchmarks the project set for itself.

## 5.1 Compliance Matrix

| # | Deliverable | Requirement Source | Verified State | Status |
|---|---|---|---|---|
| 1 | Root handler smoke suite — two cases, four assertions | AAP 0.1.1, 0.4.2 | `server.test.js:20-40`; both cases pass, both fail when their expectation is wrong | ✅ Pass |
| 2 | Loopback transport and bounded retry | AAP 0.3, 0.3.1 | `server.test.js:6-18`; absorbs a 300 ms late bind, rethrows at the 40-attempt bound | ✅ Pass |
| 3 | Deferred termination and truthful exit status | AAP 0.4.3, 0.7.1 | `server.test.js:43` plus the per-case status assignment; exit 0 on pass, 1 on failure in all three invocation modes | ✅ Pass |
| 4 | Manifest test script | AAP 0.5, 0.6 | `package.json:7` exactly as specified; six other keys byte-identical | ✅ Pass |
| 5 | Zero-dependency posture | AAP 0.6, 0.8.2 | No `dependencies`, `devDependencies`, `engines` or `"type"`; lockfile byte-identical; no `node_modules` | ✅ Pass |
| 6 | Server under test untouched | AAP 0.6, 0.8.2 | `server.js` blob identical at the base commit and at the branch tip | ✅ Pass |
| 7 | Change-set containment | AAP 0.5, 0.8.1, 0.8.2 | Exactly two paths changed: the new test file and one manifest line; nine pre-existing files untouched | ✅ Pass |
| 8 | Failure-direction verdicts | AAP 0.7.1 | A wrong expectation in the first or the final position exits non-zero with the assertion diff | ✅ Pass |
| 9 | Busy-port behaviour | AAP 0.3.1, 0.8.2 | A held port fails the run loudly (`EADDRINUSE`, `exitCode: 7`) with no retry and no handler added | ✅ Pass |
| 10 | Scope exclusions — no extra case, no hardening, no coverage tooling | AAP 0.3, 0.4.1, 0.7, 0.8.2 | Two cases and four assertions only; no 404 or error handler; no coverage, lint or CI artifact exists | ✅ Pass |
| 11 | File shape against the specified 33-line form | AAP 0.4.4, 0.7.2 | Every element verbatim, but the file is 43 lines (per-case status wrapper) | ⚠ Partial — see 5.2 |
| 12 | Discoverability of run preconditions | Path to production | No README, run book or CI definition records the free-port requirement or the filtered-run form | ⚠ Open — Section 2.2 |

## 5.2 AAP & Rule Divergences and Gaps

One divergence exists between what the AAP specifies and what the repository contains.

| What the AAP/Rule Required | What Was Delivered Instead | Why It Diverged | Impact | Remediation |
|---|---|---|---|---|
| AAP 0.4.4 and 0.1 fix the deliverable as the literal 33-line block — three `require` lines, a ten-line retry helper, two `test(...)` calls, one termination line, two one-line comments, and by 0.7.2 "nothing more" | The same block with each case body additionally wrapped in `try { … } catch (error) { process.exitCode = 1; throw error; }` (`server.test.js:21-28` and `:32-39`), making the file 43 lines; the pinned hook line, both case titles, all four assertions, both comments and the file's style are verbatim | The AAP's own guarantee in 0.4.3 — that a failing run must never be signalled as a success — cannot be met by the literal block on the installed runtime: `require('./server.js')` keeps the event loop non-empty, so the runner's root summary, the only place `process.exitCode` is raised, never reaches `beforeExit` before the deferred `setImmediate` fires and the fallback `?? 0` always wins. Where two passages of one source conflict, the stated guarantee governs the outcome | Behaviour and coverage are unchanged, and the file additionally exits with a truthful status under direct invocation, but the specification's file-shape text and the file no longer match line for line | Keep the wrapper and restate the specified shape to the 43-line form, or restore the literal 33 lines and accept a zero exit status on a failing direct run. 0.5h — Section 2.2 |

**Why this needs a decision.** The wrapper is not an embellishment; it is what makes the exit status truthful. Removing it restores the exact 33-line text and, with it, a run that prints `not ok 2` and exits 0 when the final case fails — precisely the outcome the specification's acceptance criteria exist to prevent. Keeping it leaves a specification that describes a file the repository does not contain. Either way a human should settle it deliberately, because a future reader comparing the two will otherwise treat the difference as drift. Open `server.test.js:20-40` beside the specified file shape: the observable difference is a direct `node server.test.js` run of a failing case, which exits 1 today and would exit 0 with the literal block. The same 0.5h covers updating whichever statement the team treats as normative.

No rule departures exist. No user-supplied rules were in force for this project, so the request's own constraint list — the two named request outcomes, the process-exit instruction, and the prohibition on touching `server.js` or adding dependencies — is the whole rule set, and every constraint in it is honoured.

# 6. Risk Assessment

The project has no external integration: no database, broker, third-party service or network egress. Every risk below is about how the suite behaves where it is run, or about what it does not assert. All are forward-looking.

| Risk | Category | Severity | Probability | Mitigation | Status |
|---|---|---|---|---|---|
| The fixed `127.0.0.1:3000` bind with no retry means a second run on the same host fails with `EADDRINUSE` instead of judging the code | Operational | Medium | High | Serialize the gate — one job at a time, or one runner per host — and keep the port free; the failure names the cause and does not hang | Open, accepted by design |
| The bind budget of about 975 ms (40 attempts × 25 ms) can be exceeded on a loaded host, turning a slow bind into a case failure | Technical | Low | Medium | Run the gate on an unloaded runner; treat a `fetch failed` case as retryable rather than as a code problem | Open, accepted by design |
| Only status and exact body for `GET /` and `POST /` are asserted, so a header, method- or path-specific regression, or any new branch in the handler, passes the suite | Technical | Medium | High | Extend the suite when the handler gains behaviour; Section 3 lists exactly what is unasserted today | Open |
| No lint, type-check or coverage step exists; `node --check` is the only static gate, so style, dead code and coverage drift go unmeasured | Technical | Low | High | Add a lint or type-check step with the next change set, when the no-configuration constraint no longer binds | Open |
| The process is ended by the deferred exit in the only lifecycle hook, so a later-registered `after` hook or post-run cleanup is preempted — and removing the deferral reintroduces truncated output with a zero status on a failing final case | Technical | Medium | Medium | Keep new work ahead of the hook and keep the `setImmediate` deferral in place | Open, accepted by design |
| The endpoint is unauthenticated and answers every request with the same body; it is safe only because it binds loopback | Security | Low | Low | Keep the bind on `127.0.0.1`; the handler reads no input and no credential exists in the project | Open, accepted by design |
| A direct `node server.test.js` prints each case but not the `1..2` / `# tests` totals, so a developer debugging that way sees no summary | Operational | Low | High | Use `npm test` or `node --test`; the working forms are in Section 9 | Open, accepted by design |
| Manifest metadata is stale: `main` names an `index.js` that does not exist, and no `engines` floor is pinned, so entry-point-resolving tooling fails and a future major runtime could shift `node:test` behaviour this suite relies on | Operational | Low | Medium | Correct `main` and consider an `engines` floor in a change permitted to touch the manifest | Open, pre-existing |

# 7. Visual Project Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Hours Breakdown
    "Completed Work (10.5h)" : 10.5
    "Remaining Work (2.5h)" : 2.5
```

Remaining hours by priority, from Section 2.2:

| Priority | Hours | Items |
|---|---|---|
| High | 1.5 | Pipeline placement that serializes the fixed loopback port |
| Medium | 1.0 | File-shape reconciliation (0.5h) and run-precondition documentation (0.5h) |
| Low | 0.0 | No outstanding low-priority work in the measured scope |
| **Total** | **2.5** | Matches Remaining Hours in Section 1.2 |

# 8. Summary & Recommendations

**What was delivered.** The service that previously had no automated test now has one: `server.test.js` at the repository root, two cases over a real loopback socket, four assertions comparing status and the exact 14-byte body, a bounded retry that absorbs the asynchronous bind, and a single deferred exit that ends the process on a socket the server cannot close. `package.json:7` runs it, so `npm test` gives `2 tests, 2 passed, 0 failed` from a clean checkout with no install step. The server itself is byte-identical to the base commit, and the change set is exactly two paths.

**What was exercised.** Both documented commands, zero-configuration discovery, single-case selection, injected failures in the first and final position, a held port, a 300 ms late bind and a server that never binds were all executed against this repository. The application was started and probed directly: `GET`, `POST`, `PUT`, `OPTIONS` and an unmatched path each returned 200 with `text/plain` and the identical 14 bytes, with one banner line on stdout and nothing on stderr. The suite's exit status is truthful in every invocation mode, including when only the final case fails. Sixteen executed tests back Section 3 — eleven passing runs and five deliberately failing probes, as designed.

**What remains.** The measured completion of the AAP-scoped and path-to-production work is **81% (10.5 of 13.0 hours)**. The remainder is small but real: one partial requirement — the delivered file is 43 lines where the specification pins 33, because each case records its own failure status (Section 5.2) — and two path-to-production steps: placing the suite in a pipeline that serializes its fixed loopback port, and documenting the run preconditions and the working filtered invocation. No capability delivered is unverified; nothing was deferred silently.

**Critical path.** Serialize the port (1.5h) so the gate cannot fail for reasons unrelated to the code; then settle the file-shape question (0.5h) so the specification and the repository agree; then publish the run preconditions (0.5h) so the next developer does not rediscover them. The remaining risks are documented constraints rather than unknowns: the fixed port, the ~975 ms bind budget, the deliberately narrow assertion surface, the absent lint and coverage gates, and the deferred exit that owns the end of the process.

**Production readiness.** The test deliverable is ready to use as a regression gate for the service's response contract, and ready to be relied on today by running `npm test`. It is not yet wired into a pipeline, and its assertion surface covers only the two outcomes it was asked to pin. Success looks like: `npm test` green on a serialized pipeline run; a failing expectation producing a non-zero exit with the assertion diff; and a new contributor able to run the suite, and one filtered case, from documentation alone.

# 9. Development Guide

Every command below was executed against this repository and returns on its own. Run all of them from the repository root.

**System prerequisites**

- Node.js 22.x — verified on `v22.23.5`; the suite uses `node:test`, `node:assert/strict` and the global `fetch`, which need Node.js 20 or newer.
- npm 10.x — verified on `10.9.9`; used only to launch the suite through the manifest.
- A free TCP port `3000` on `127.0.0.1` — the only runtime precondition.
- Nothing else: no database, message broker, container runtime or build toolchain, and no compiler step.

**Environment setup**

- No environment variables, secrets or `.env` file are read or required by the suite or the server.
- Take a checkout of the repository and change into it; every command assumes that directory.
- Confirm the port is free before running anything:

```powershell
Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue
```

Silence means the port is free. On macOS or Linux the equivalent is `lsof -i :3000`.

**Dependency installation**

- None. Do not run `npm install`, `npm ci` or `npm i -D`: the manifest declares no dependencies, and an install would rewrite the lockfile that must stay byte-identical.
- There is no `node_modules` directory and none is needed.

**Run the test suite**

```powershell
npm test
```

Expected: exit status `0`, taking about 130 ms, with this verdict block:

```text
ok 1 - GET / responds 200 with the exact body
ok 2 - POST / responds identically
1..2
# tests 2
# pass 2
# fail 0
```

The same suite runs directly, and is discovered without any configuration:

```powershell
node --test server.test.js
node --test
```

To run a single case, the flag must come before the file positional:

```powershell
node --test --test-name-pattern "GET / responds" server.test.js
```

That run prints `1..1` and `# tests 1`. Do not use `npm test -- --test-name-pattern GET` for this purpose: it exits 0 but runs both cases, because npm forwards the flag after the file positional where Node.js does not apply it.

**Start the application and exercise it**

```powershell
node server.js
```

It prints one line, `Server running at http://127.0.0.1:3000/`, and nothing to stderr. From a second shell:

```powershell
curl.exe -sS -D headers.txt -o body.bin -w "code=%{http_code} type=%{content_type} size=%{size_download}`n" http://127.0.0.1:3000/
curl.exe -sS -X POST -o post.bin -w "code=%{http_code} size=%{size_download}`n" http://127.0.0.1:3000/
curl.exe -sS --path-as-is -o nope.bin -w "code=%{http_code} size=%{size_download}`n" http://127.0.0.1:3000/nope
```

Expected for each: `code=200 type=text/plain size=14`, a body of 14 bytes ending in `0A`, and the same bytes for all three — the handler inspects neither method nor path. Stop the server by the process that owns the port, never by image name:

```powershell
$portOwner = (Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess
Stop-Process -Id $portOwner
```

**Verification steps**

- `npm pkg get scripts.test` prints `"node --test server.test.js"` — the gate runs the file it names.
- `node --check server.test.js` and `node --check server.js` exit silently with status `0`; this is the project's only static check.
- `git status --porcelain` prints nothing after a run: the suite writes no files and leaves no listener.
- To see the failure direction yourself, copy `server.js` and `server.test.js` into a scratch directory outside the checkout, change the expected body to `'Hello, World!'` in one case, and run `node --test server.test.js` there: it prints `not ok` with the expected/actual diff and exits `1`.

**Troubleshooting**

| Symptom | Cause | Action |
|---|---|---|
| `Error: listen EADDRINUSE: address already in use 127.0.0.1:3000`, `not ok 1 - server.test.js`, `exitCode: 7` | Another process holds the port — a second run of this suite, or any other listener on 3000 | Find the port owner, free it, rerun. The suite deliberately has no bind retry, so do not add one |
| Both cases fail with `error: 'fetch failed'` after roughly 2.6 s | Nothing is listening: the server never bound and the retry bound ran out | Confirm the server process started and that `server.js` was not modified |
| `not ok` with expected/actual naming the trailing newline | The response body differs from `Hello, World!\n` | Compare the bytes on the wire; the asserted literal includes the single line feed |
| The cases print their results and the process never exits | The deferred termination line at the end of `server.test.js` is missing | Restore the `test.after(() => setImmediate(() => process.exit(process.exitCode ?? 0)));` line as the last line |
| `Could not find 'server.test.js'` or `npm error Missing script: "test"` | The command ran from the wrong directory, or `package.json` no longer carries the script | Run from the repository root and check `package.json:7` |
| A run filtered by name still prints `# tests 2` | The filter was passed through npm, after the file positional | Put the flag before the file: `node --test --test-name-pattern "…" server.test.js` |

# 10. Appendices

**A. Command Reference**

| Purpose | Command |
|---|---|
| Run the suite through the manifest | `npm test` |
| Run the suite directly | `node --test server.test.js` |
| Discover test files with no configuration | `node --test` |
| Run one case | `node --test --test-name-pattern "GET / responds" server.test.js` |
| Parse check (the only static gate) | `node --check server.test.js` and `node --check server.js` |
| Read the wired script | `npm pkg get scripts.test` |
| Check the port | `Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue` |
| Start the application | `node server.js` |
| Stop the application by port owner | `Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess` |
| Inspect the response bytes | `curl.exe -sS -D headers.txt -o body.bin -w "code=%{http_code} size=%{size_download}`n" http://127.0.0.1:3000/` |

**B. Port Reference**

| Port | Binding | Used By | Notes |
|---|---|---|---|
| 3000 | `127.0.0.1` only (never `0.0.0.0`) | `server.js` listener, and every run of the suite | Hard-coded, not configurable, and shared with every other process on the host that wants 3000; a busy port fails the suite loudly |

**C. Key File Locations**

| Path | Role |
|---|---|
| `server.js` | The service under test: 14 lines, binds `127.0.0.1:3000`, returns 200 with `Hello, World!\n`, exports nothing |
| `server.test.js` | The suite: two cases, four assertions, retry helper, deferred exit (43 lines) |
| `package.json` | Manifest; line 7 carries the `test` script |
| `package-lock.json` | Dependency-free lockfile stub, unchanged by this work |
| `README.md` | Two-line repository note; not part of the test deliverable |

**D. Technology Versions**

| Component | Version | Source |
|---|---|---|
| Node.js | v22.23.5 | `node --version`; the suite's constructs need Node.js 20 or newer, and no `engines` floor is pinned |
| npm | 10.9.9 | `npm --version` |
| `node:test` / `node:assert/strict` | shipped with the runtime | No package, no version pin |
| `fetch` (HTTP client) | global, shipped with the runtime | Used without a wrapper or timeout |
| Output format | TAP, the runner's default | Yields the `# tests` / `# pass` / `# fail` counters |

**E. Environment Variable Reference**

| Variable | Required | Purpose |
|---|---|---|
| — | No | None is read by the suite or the server. `PORT` and `HOST` have no effect: the bind is hard-coded, which was verified by setting them and observing the server still listening on `127.0.0.1:3000` |

**F. Developer Tools Guide**

- **Test runner** — the `node` binary itself; `npm test` is a thin wrapper over `node --test server.test.js`. No framework, watch mode or configuration file is involved.
- **HTTP client** — `curl.exe` on this host, or the global `fetch` the suite uses. The server also answers with plain `GET` from any HTTP client.
- **Port inspection** — `Get-NetTCPConnection` on Windows; `lsof -i :3000` or `ss -ltnp` elsewhere.
- **Not present, by design** — no lint, formatter, type checker, coverage tool, bundler, container definition or CI workflow. `node --check` is the only static gate, and adding any of the others is a scope decision for a future change set.

**G. Glossary**

| Term | Meaning Here |
|---|---|
| `node:test` | The test runner built into Node.js; `test(...)` declares a case and `test.after(...)` a lifecycle hook |
| TAP | Test Anything Protocol, the runner's default output format (`ok` / `not ok`, `1..2`, `# tests`, `# pass`, `# fail`) |
| Loopback | The `127.0.0.1` interface, reachable only from the host itself |
| Bounded retry | The `send(method)` helper's 40 attempts at 25 ms intervals before it rethrows the last error (~975 ms in total) |
| `EADDRINUSE` | The error raised when something already holds the port; the suite treats it as a loud failure, not a condition to retry |
| Deferred exit | Ending the process from a `test.after` hook through `setImmediate`, so the runner's per-case results are printed before the process ends |
| Truthful exit status | A run that exits non-zero when any case fails, including a failing final case, in direct, `--test` and `npm test` invocation |
