---
description: Priming the AI agent session with git history and project context
---

Run this workflow at the start of every session to ensure I have full context on your latest work.

// turbo-all
1. Check for the latest remote commits: `git fetch origin`
2. Grab the last 20 commits: `git log --oneline -20`
3. Scan for uncommitted work: `git status`
4. Load the PRD: `cat docs/prd.md` (or equivalent)
5. Generate a "Session Self-Diagnosis Report" summarizing the above.
