# TP-6714 retest project

Small JavaScript project with **fake** planted secrets. The values are random and work nowhere.

## The bug

gitleaks was registered twice, so JavaScript scans ran both copies. The JavaScript copy could crash or time out and still
report "completed, no secrets found". The fix switches the JavaScript copy off.

## How to retest

1. Start a **new** White Box scan of branch `main` (old scans still show two tasks).
2. Find the tasks named `gitleaks`.

| Result | What you see |
|---|---|
| Pass | Exactly one `gitleaks` task, language `security`, completed, with secret findings |
| Fail | A `gitleaks` task with language `javascript`, no `gitleaks` task, or zero findings |

## Expected findings

Checked with gitleaks 8.18.2 (the version in the platform catalog) by the `scan-check` GitHub Actions job.

| File | Rule | Where |
|---|---|---|
| `src/config.js` line 2 | `generic-api-key` | current code |
| `src/config.js` line 3 | `jwt` | current code |
| `certs/fake_signing.key` | `private-key` | current code |
| `src/legacy.js` | `generic-api-key` | removed; git history only |

| Count | Full git history scanned | Only current code scanned |
|---|---|---|
| Findings | 4 | 3 |
| Distinct rules | 3 | 3 |
| History-only findings | 1 | not reported |

<!-- dummy commit 2026-12-15 to re-run the scan -->

<!-- dummy commit 2026-12-15 second, to re-run the scan -->
