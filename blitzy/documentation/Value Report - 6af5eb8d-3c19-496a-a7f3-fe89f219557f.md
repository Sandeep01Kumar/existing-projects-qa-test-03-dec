# 1. Value Delivered

Your team now owns a Node.js tutorial that shows a learner the whole journey from an incoming request to an outgoing response in one readable file, with no framework, no package to download and nothing to configure. Someone who opens the project names a port and starts the server, sends a greeting request and gets the answer the guide shows, has every other address and method refused in the same plain way, watches each request arrive with its time, method and path, and stops the server with CTRL+C — and meets a sentence they can act on, rather than a stack trace, when the port value is wrong or the port is already taken. That teaching material would have held one of your engineers for 3.9 working days of design, writing, testing and correction. An engineer working with an AI coding assistant would have been in that work for all of it, starting each piece, steering it and checking what came back; with Blitzy your team approves the plan before the work and reviews the pull request after it, and your engineers were free for other work in between.

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "layout": "dagre", "htmlLabels": true, "flowchart": {"theme": "base", "look": "classic", "htmlLabels": true, "padding": 3, "nodeSpacing": 16, "rankSpacing": 22, "diagramPadding": 2, "wrappingWidth": 200}, "themeVariables": {"fontSize": "15px", "primaryColor": "#F4F1FE", "primaryTextColor": "#333333", "primaryBorderColor": "#F4F1FE", "lineColor": "#5B39F3"}, "themeCSS": ".nodeLabel { display: block; box-sizing: border-box; width: 172px; padding: 10px 0 } .nodeLabel b { display: block; font-size: 28px; line-height: 34px; font-weight: 600; color: #5B39F3 }"}}%%
flowchart LR
    tile0["<b>31</b>engineer-hours"] ~~~ tile1["<b>$3,100</b>cost avoided"] ~~~ tile2["<b>6 hours</b>Blitzy run time"]
```

**Who the work holds, and for how long.** One block is one engineer for one calendar day.

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "gantt": {"displayMode": "compact", "useWidth": 600, "barHeight": 16, "barGap": 0, "topPadding": 28, "leftPadding": 184, "rightPadding": 28, "gridLineStartPadding": 4, "fontSize": 15, "sectionFontSize": 15, "topAxis": true}, "themeVariables": {"taskBkgColor": "#2D1C77", "activeTaskBkgColor": "#5B39F3", "taskTextOutsideColor": "#333333", "taskTextDarkColor": "#333333", "sectionBkgColor": "#FFFFFF", "altSectionBkgColor": "#FFFFFF", "sectionBkgColor2": "#FFFFFF", "titleColor": "#333333", "textColor": "#666666"}, "themeCSS": ".task { stroke: #FFFFFF; stroke-width: 2px; rx: 3px } .active0 { stroke-width: 0 } .taskText, .taskTextOutsideRight, .taskTextOutsideLeft, .grid .tick, .grid ~ .grid .domain { display: none } .grid .domain { display: block; stroke: #FFFFFF; stroke-width: 3000px } .grid ~ .grid .tick { display: block } .grid .tick line { stroke: #E4DEFD } .grid .tick text { font-size: 12px; transform: translateY(-5px) } .activeText0 { display: block } .activeText0:not(.taskTextOutsideRight) { fill: #FFFFFF !important } .sectionTitle0 { transform: translateX(-10px) } .task1 { transform: translateY(8px) } .task2 { transform: translateY(16px) } .task3 { transform: translateY(24px) } .sectionTitle1 { transform: translate(-10px, 8px) } .sectionTitle2 { transform: translate(-10px, 16px) } .sectionTitle3 { transform: translate(-10px, 24px) }"}}%%
gantt
    dateFormat YYYY-MM-DD
    axisFormat Day %-d
    tickInterval 1day
    weekday monday
    todayMarker off
    section Blitzy, 0.2 days
    none of your engineers :active, 2001-01-01, 4.7h
    section 1 engineer, 5.4 days
    held :2001-01-01, 24h; held :2001-01-02, 24h; held :2001-01-03, 24h; held :2001-01-04, 24h; held :2001-01-05, 24h; held :2001-01-06, 9.5h
```

What that is worth to a team with other work waiting is the freedom itself: a tutorial your people can teach from arrived without a single one of its days holding an engineer of yours.

# 2. What You Can Do Now

The largest share of the effort went where a learner notices it first: the server can be started on the port you choose, and stopped again, without an unexplained failure. Around that sit the greeting and the refusal that carry the lesson, a usage guide whose every command was run, a project that needs no installation, and a line on the console for each request as it arrives.

**Completed hours by capability.**

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "xyChart": {"width": 600, "height": 190, "showDataLabel": true, "showDataLabelOutsideBar": true, "plotReservedSpacePercent": 45, "xAxis": {"labelFontSize": 15, "labelPadding": 8, "showTick": false, "axisLineWidth": 1}, "yAxis": {"showLabel": false, "showTick": false, "showTitle": false, "showAxisLine": false}}, "themeVariables": {"xyChart": {"backgroundColor": "#FFFFFF", "plotColorPalette": "#5B39F3", "xAxisLabelColor": "#333333", "xAxisLineColor": "#C9C2E8", "dataLabelColor": "#333333"}}, "themeCSS": ".left-axis text { font-size-adjust: 0.52 } .bar-plot-0 text { font-size: 15px; font-weight: 600 } .bar-plot-0 rect { rx: 2px }"}}%%
xychart-beta horizontal
    x-axis ["Start, stop and change the port safely", "Serve /hello and refuse the rest", "Hand a learner a guide that runs", "Clone it and run it, no install", "See every request as it arrives"]
    y-axis 0 --> 16
    bar [13, 7, 6, 3, 2]
```

| Capability | What it gives you | Hours | Value |
| --- | --- | --- | --- |
| Start, stop and change the port safely | Whoever runs the tutorial picks the port it listens on and gets a plain sentence instead of a crash when that value is wrong or the port is already taken. Pressing CTRL+C stops the server at once and frees the port, so a reader or a class starts again immediately. | 13 | $1,300 |
| Serve /hello and refuse the rest | Every request gets one of two outcomes a learner can predict: the greeting, or a refusal that comes back the same way for any other address or method. The answer arrives well inside the 10 ms the brief set, 50 requests at once are all answered, and memory holds steady over a thousand of them. | 7 | $700 |
| Hand a learner a guide that runs | An instructor or a self-taught beginner has one ordered document to work from, taking in what the project is for, what to have installed, how to run it, what to try, the output to expect, how to stop it and how to change the port. Every command in it was run and printed the output shown beside it, so anyone who copies a block sees what the guide says they will see. | 6 | $600 |
| Clone it and run it, no install | Anyone who clones the project finds the three files the tutorial is made of and starts it with the standard npm start command, with nothing to download, no lockfile and no version to keep current. A reader opening the folder sees the whole project at a glance. | 3 | $300 |
| See every request as it arrives | An instructor or a learner watches each request land with its time, method and path, including the requests that were refused. What the server received is on screen as it happens, so a lesson can be built on it. | 2 | $200 |

The five rows account for the 31 completed engineering hours, and at $100 an hour they value the work at $3,100.

# 3. What Is On Your Branch

Your branch carries 317 billed lines, and what the tutorial runs on is three files at the repository root: the application, its manifest and the usage guide. Code, comments and removed lines are billed; blank lines are not.

**Billed lines by category.**

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "sankey": {"width": 380, "height": 136, "nodeWidth": 8, "nodePadding": 22, "showValues": false, "labelStyle": "outlined", "nodeAlignment": "justify", "linkColor": "#5B39F3"}, "themeVariables": {"mainBkg": "#FFFFFF"}, "themeCSS": ".node:first-child rect { paint-order: stroke; stroke: #FFFFFF; stroke-width: 3000px } .node rect { fill: #5B39F3 } .link { mix-blend-mode: normal !important } .link path { stroke-opacity: 0.35 } .node-labels text { font-size: 15px } .node-labels .sankey-label-bg { font-size: 17px; opacity: 0 }"}}%%
sankey-beta
"317 billed lines","Production code, 106",106
"317 billed lines","Tests, 6",6
"317 billed lines","Test data and fixtures, 44",44
"317 billed lines","Documentation, 161",161
```

| Category | Files | Code | Comments | Removed | Blank |
| --- | --- | --- | --- | --- | --- |
| Production code | 2 | 88 | 15 | 3 | 20 |
| Tests | 1 | 0 | 0 | 6 | 0 |
| Test data and fixtures | 1 | 0 | 0 | 44 | 0 |
| Documentation | 1 | 161 | 0 | 0 | 56 |

Production code is the two files the project runs on: the application, 88 lines of code with 15 of comment, and the manifest that declares the Node.js version floor and the start command. Everything the product does lives in that one application file — the port check, the matching of requests to responses, the console line, both replies, the two failure messages and the shutdown — with each concern in its own named function, so whoever has to change a message or add a second address knows where to go and needs to open nothing else. The comments mark the three points a newcomer would otherwise have to look up: why the port arrives as text, why a busy port is caught differently from a bad value, and why the shutdown checks that a newer Node.js feature is present.

Six of the lines billed under Tests and 44 of those under Test data and fixtures are removals: a test class and a list of industry names that were tracked in the repository. They are billed because taking them out was part of the work, and with them gone the checkout a learner opens holds the tutorial and nothing else. The Project Guide records those removals and what the review of the branch settles about them.

Documentation is the usage guide, 161 lines and the only written explanation of the project. It is the file a maintainer edits when a command changes, and because each command is shown beside the output it prints, any change to a reply or a message has one other place to be brought into line.

The production code took the place of a much shorter earlier version of the same server, and the delivered form is larger because it does more and says more about what it does:

| Original code | New production code | New lines for each original line |
| --- | --- | --- |
| 24 | 103 | 4.3 |

The 24 lines it replaced answered every address with the same greeting, on one fixed port, for connections from the local machine only, with no line per request, no way to choose a port, no message when the port was wrong or busy, and no shutdown. The 103 lines now carry that greeting plus an explicit refusal for everything else, a line of console output for each request, a validated port, two failure messages that name the problem and the way forward, and a stop that releases the port. For the people who maintain it, the gain is that every behaviour the tutorial teaches can be found by name and changed without reading the rest, and for the readers it is a request cycle they can follow in order from the top of the file to the bottom.

# 4. How It Was Proven

What reached your branch was checked before it was delivered, and the 31 completed hours already include the testing, review and correction your own engineers would otherwise have done, so that effort is part of what the work spared you. Fifteen reviews read the delivered code against the plan and the project's own rules, and twelve test runs exercised the product the way its users and the other systems that call it do: starting it, sending it requests from a separate client, and watching what came back. One issue was raised during those checks, and it was corrected before delivery.

**How the work was checked.**

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "layout": "dagre", "htmlLabels": true, "flowchart": {"theme": "base", "look": "classic", "htmlLabels": true, "padding": 3, "nodeSpacing": 16, "rankSpacing": 22, "diagramPadding": 2, "wrappingWidth": 200}, "themeVariables": {"fontSize": "15px", "primaryColor": "#F4F1FE", "primaryTextColor": "#333333", "primaryBorderColor": "#F4F1FE", "lineColor": "#5B39F3"}, "themeCSS": ".nodeLabel { display: block; box-sizing: border-box; width: 120px; padding: 10px 0 } .nodeLabel b { display: block; font-size: 28px; line-height: 34px; font-weight: 600; color: #5B39F3 }"}}%%
flowchart LR
    tile0["<b>15</b>reviews"] --> tile1["<b>12</b>test runs"] --> tile2["<b>1</b>issue found"] --> tile3["<b>52</b>tests passing"]
```

What the checks established is what you and your learners can rely on. The greeting comes back with exactly the status, headers and body the guide states, and every other address and method receives the same refusal, so no request produces an outcome outside the two the tutorial teaches. Each request leaves one line of console output in the order it arrived, the refused ones included. A port value outside the accepted range, or a privileged port below it, is turned down with a message that names the value and the range and a non-zero exit, before anything binds. A port already in use is reported with a way forward instead of a stack trace. Pressing CTRL+C prints its line once, releases the port and exits cleanly, and a second keypress prints nothing further. The manifest declares no package and the application imports only the module built into Node.js, so nothing was fetched to build it and nothing needs updating to keep it running. The source contains no dynamic evaluation, no file access, no outbound network call and no stored state, and no internal error detail can reach a caller as a reply. Against the speed and stability the brief asked for, the finished server answered in a median 0.53 ms with a worst case of 1.60 ms over 100 requests on one connection, answered 50 simultaneous requests all correctly, and moved resident memory by under 8 MB across 1,000 requests. All 52 checks pass.

For the people who depend on the work, that means the behaviour an instructor demonstrates is the behaviour a learner receives, and the messages a reader meets when something goes wrong are the ones the guide says to expect.

# 5. How We Calculated This

Every figure in this report rests on the following, so you can put in your own rate or team and reach your own figure.

- **Engineering hours: 31.** That is what an engineer working with an AI coding assistant would need for the completed work, with its testing, review and corrections included, and it is the completed hours the Project Guide states. An engineer working with an assistant stays in the work for all of its hours, because each piece has to be started, steered and checked.
- **Cost avoided: $3,100.** Those 31 hours at $100 an hour. It is the engineering cost avoided, before the price of Blitzy.
- **Working time for one engineer: 3.9 working days.** 31 hours at 8 hours a day, 40 hours a week and 2,080 hours a year. Working days count no weekends; calendar days do.
- **Calendar time for one engineer: 5.4 calendar days.** One engineer works 8 hours a day on 5 of every 7 calendar days, and the 31 hours are that engineer's alone to carry.
- **Blitzy's calendar time: 0.2 calendar days.** Blitzy's run time is 6 hours. It counts each clock hour in which the run was working and leaves out the hours it waited, and the work goes on around the clock, so 24 of those hours are one calendar day. Blitzy ties up no engineer while it works.
- **Your own time:** the time your team spends approving the plan before the work and reviewing the pull request after it is not counted in any figure in this report.
- **Billed lines: 317.** These are the lines this delivery is billed for at commit 0c60fa26da95f5fb2cc631b7651fee9d374d6f62. Code, comments and removed lines are billed; blank lines are not. The bill also charges the current Project Guide and the current Value Report once each, and those lines are not in this report's figures.
- **Categories:** production code is what the product runs, builds or deploys with; tests are code that checks it; test data and fixtures are the data and stand-ins tests read; documentation is written for people.
- **Original code against new: 24 lines against 103, or 4.3 new lines for each original line.** Both sizes count code and comments and leave out blank lines. The original is counted as it stood before this delivery, and the new figure is this delivery's production code.
- **Checks: 15 reviews, 12 test runs, 1 issue found, 52 tests passing.** These are the counts recorded for this delivery.
