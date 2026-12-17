# TDL-49 Test Repo

Test data for TDL-49 — "Nothing to analyze" message hides real reason.

## Branch: `tdl-49` (this branch)

Negative-case fixture: one tool must come out **skipped** ("nothing to analyze"),
and one tool must come out **genuinely failed** (real error, not a skip), in the
same run, so the two message paths in TDL-49's fix can be told apart.

| Scenario | Tool | Expected message |
|----------|------|-------------------|
| No TypeScript source anywhere in `src/` (folder kept empty via `.gitkeep`) | ts-eslint-sonarjs | "Nothing to analyze" / N/A — no applicable TS files, not a tool error |
| `src/corrupt-encoding.js` — valid JS text with illegal UTF-8 byte sequences (lone continuation bytes, an overlong encoding, a raw surrogate pair) spliced into the middle | lizard | Real failure (expected: decode error / crash on read), should surface as "Metric unavailable — analysis did not complete", never "Nothing to analyze" |

`fixtures/lizard-crash/deep_nesting.js` (20,000 levels of nested `if(true){...}`)
is still present from the first attempt but did **not** reproduce a lizard failure —
lizard counts branching tokens with a linear scan rather than a recursive-descent
parse, so extreme nesting alone just inflates the CCN number instead of crashing
the tool. Kept for reference; the active trigger is the encoding one below.

### Why this should make `ts-eslint-sonarjs` skip, not fail

`src/` has zero `.ts`/`.tsx` files (previous calculator/format-utils source removed
for this branch). `corrupt-encoding.js` is `.js`, not `.ts`/`.tsx`, so it should stay
invisible to a TypeScript-aware linter. There is nothing of the right type for it to
run against, so it should report a genuine "not applicable" / nothing-to-check
condition rather than an error.

### Why this should make `lizard` fail, not skip

`src/corrupt-encoding.js` is mostly plausible JavaScript, but has a run of illegal
UTF-8 byte sequences spliced into a comment in the middle (not just "weird"
characters — bytes that are not valid UTF-8 under any interpretation: lone
continuation bytes, an overlong 2-byte encoding of `/`, and an unpaired surrogate).
A tool that opens the file with strict UTF-8 decoding (as lizard does) should raise
a decode error it doesn't catch gracefully — a real read/parse failure, not "no code
to check".

### Caveat

This fixture was built from known failure patterns for these tools, without access
to this platform's own tool-dispatch source — the first attempt (deep nesting) did
not reproduce a lizard failure, which is why this file replaces it as the active
trigger. If a scan still doesn't reproduce one of the two outcomes above, record the
actual skip/failure reason from the run (and which file it names, if any) so the
fixture can be adjusted again rather than assumed fixed.

## Branch: `tdl-49-no-result-messages-test` (main)

| Scenario | Tool | Expected message (after fix) |
|----------|------|-------------------------------|
| No PII log patterns in code | semgrep-pii | "No applicable code found" (not "Nothing to analyze") |
| No lockfile present (npm/pnpm) | pnpm-audit, osv-scanner-ts | Real skip reason: lockfile_unavailable |
| No fast-check driver configured | fast-check | Real skip reason: fast_check_driver_unavailable |
