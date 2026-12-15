# TDL-49 Test Repo

Test data for TDL-49 — "Nothing to analyze" message hides real reason.

## What this repo triggers

| Scenario | Tool | Expected message (after fix) |
|----------|------|-------------------------------|
| No PII log patterns in code | semgrep-pii | "No applicable code found" (not "Nothing to analyze") |
| No lockfile present (npm/pnpm) | pnpm-audit, osv-scanner-ts | Real skip reason: lockfile_unavailable |
| No fast-check driver configured | fast-check | Real skip reason: fast_check_driver_unavailable |

## Why no lockfile?

Intentionally omitted — this repo uses npm install at runtime but has no committed
lockfile. This triggers the `lockfile_unavailable` skip reason, which TDL-49 should
display clearly instead of "Nothing to analyze".

## Structure

```
src/   TypeScript source — pure logic, no PII log statements
```
