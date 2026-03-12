---
name: priming-session
description: Orients the AI agent at the start of a new chat session by reading global rules, the project PRD, and git history. Outputs a Self-Diagnosis Report showing what was last built and what the next logical step is. Use at the start of every new session when picking up an existing project.
---

# Session Primer

Run this at the start of every new chat session before doing any work. It loads all necessary context so you start informed, not cold.

## When to use this skill
- Opening a new chat session on an existing project
- Picking up work after any break or context reset
- Any time you need to re-orient to where a project stands

## Workflow

### Step 1: Load Global Rules
Read `C:/Users/bradm/.gemini/antigravity/AGENTS.md`.
Internalize all rules — they apply for the entire session.

### Step 2: Load Project Rules (if they exist)
Check for a project-level `AGENTS.md` at the project root.
If found, read it. Project rules extend (not replace) global rules.

### Step 3: Load the PRD (if one exists)
Check for a PRD in this order:
1. `docs/prd.md`
2. `PRD.md`
3. Any file matching `docs/*prd*` or `docs/*requirements*`

If found, read it and identify the current phase and any incomplete sections.
If not found, note it — suggest creating one with the `create-prd` skill before starting new work.

### Step 4: Read Git History as Long-Term Memory
Check if this is a git repository. If it is, run:
1. `git fetch origin` (to sync with remote history)
2. `git log --oneline -20`

Read these commits to understand:
- What has recently been built
- What patterns and conventions are being used
- What phase of work the project is in

If the repo has no commits yet, note it.

### Step 5: Scan for In-Progress Work
Check for:
- Any `task.md` files with incomplete items
- Any plan files in `docs/plans/`
- Any files recently modified (check `git status`)

### Step 6: Output Self-Diagnosis Report
Present this report before doing anything else:

```
## Session Self-Diagnosis Report

### Project State
[1-2 sentences on what this project is and where it currently stands]

### Recently Completed
[Summarized from git log — what was last built and committed]

### In-Progress Work
[Any open tasks, incomplete plans, or uncommitted changes]

### Logical Next Step
[One clear, specific recommendation for what to work on this session]

### Missing Context
[Note anything absent: no PRD, no git history, no AGENTS.md, etc.]
```

## Key Rules
- Do NOT begin any implementation work until the report is presented and Brad has acknowledged it.
- If the PRD exists but seems outdated compared to git history, flag the mismatch — do not silently ignore it.
- If git log shows inconsistent commit formatting, note it — commits should follow the format in AGENTS.md.
- Keep the report concise. It is an orientation, not a document.
