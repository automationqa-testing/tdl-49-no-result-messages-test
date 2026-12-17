# TDL-49 Test Repo

Test data for TDL-49 — "Nothing to analyze" message hides real reason.

## Branch: `tdl-49` (this branch)

Negative-case fixture: one tool must come out **skipped** ("nothing to analyze"),
and one tool must come out **genuinely failed** (real error, not a skip), in the
same run, so the two message paths in TDL-49's fix can be told apart.

| Scenario | Tool | Expected message |
|----------|------|-------------------|
| No TypeScript source anywhere in `src/` (folder kept empty via `.gitkeep`) | ts-eslint-sonarjs | "Nothing to analyze" / N/A — no applicable TS files, not a tool error |
| `fixtures/lizard-crash/deep_nesting.js` — one function with 20,000 levels of nested `if(true){ ... }` | lizard | Real failure (expected: parser recursion error / crash), should surface as "Metric unavailable — analysis did not complete", never "Nothing to analyze" |

### Why this should make `ts-eslint-sonarjs` skip, not fail

`src/` has zero `.ts`/`.tsx` files (previous calculator/format-utils source removed
for this branch). There is nothing of the right type for a TypeScript-aware linter
to run against, so it should report a genuine "not applicable" / nothing-to-check
condition rather than an error.

### Why this should make `lizard` fail, not skip

`fixtures/lizard-crash/deep_nesting.js` is syntactically valid JavaScript but has
20,000 levels of brace nesting in a single function. Complexity tools that compute
nesting depth via recursive descent (lizard included, per upstream reports) can hit
their interpreter's recursion limit on input like this and crash outright instead of
producing a result — a real tool failure, not "no code to check".

### Caveat

This fixture was built from known failure patterns for these tools, without access
to this platform's own tool-dispatch source. If a scan doesn't reproduce one of the
two outcomes above, record the actual skip/failure reason from the run and adjust
the fixture (e.g. increase nesting depth, or try a different construct) rather than
assuming the platform is already fixed for that path.

## Branch: `tdl-49-no-result-messages-test` (main)

| Scenario | Tool | Expected message (after fix) |
|----------|------|-------------------------------|
| No PII log patterns in code | semgrep-pii | "No applicable code found" (not "Nothing to analyze") |
| No lockfile present (npm/pnpm) | pnpm-audit, osv-scanner-ts | Real skip reason: lockfile_unavailable |
| No fast-check driver configured | fast-check | Real skip reason: fast_check_driver_unavailable |
