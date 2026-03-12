---
name: evolving-system
description: Runs a post-mortem after a bug fix, recurring mistake, or completed complex feature. Analyzes the root cause and updates AGENTS.md or project rules so the agent never makes the same mistake again. Use when a debugging session ends, a pattern of mistakes is noticed, or a complex feature reveals a gap in the AI layer.
---

# System Evolver

Fixing a bug is half the job. The other half is making sure the AI never causes that bug again.

This skill turns pain points into permanent improvements to the AI layer — AGENTS.md, project rules, or a new skill — so the system gets smarter with every problem solved.

## When to use this skill
- After a difficult or recurring bug is resolved
- After completing a complex feature that revealed gaps in the workflow
- When you notice the AI keeps making the same mistake
- When a workaround was used that should become a standard rule

## Workflow

### Step 1: Capture What Happened
Ask Brad to describe the situation in plain terms:
"What went wrong, and what did we have to do to fix it?"

If this follows a `systematic-debugging` session, read the debug notes — don't ask Brad to repeat what's already documented.

### Step 2: Identify the Root Cause Pattern
Analyze the situation and classify what type of problem this was:

| Type | Description | Where the fix goes |
|------|-------------|-------------------|
| **Agent behavior** | The AI did something it shouldn't (added unrequested code, skipped a step, chose the wrong approach) | `AGENTS.md` Hard Stops or Workflow |
| **Project pattern** | A convention or constraint specific to this project that the AI didn't know | Project `AGENTS.md` |
| **Workflow gap** | A step that should always happen but isn't in the current workflow | `AGENTS.md` Mandatory Workflow or a skill update |
| **Reusable process** | A multi-step solution that will be needed again | New skill via `creating-skills` |
| **Confusing codebase** | A part of the project that keeps tripping up the AI | Confusion Log in `AGENTS.md` |

State the classification out loud before proposing any fix.

### Step 3: Write the Rule
Draft the smallest possible rule that prevents the recurrence.

Rules must be:
- **Actionable** — the agent can act on it immediately
- **Specific** — describes exactly what to do or not do
- **Single** — one rule per problem, not a paragraph

Good: `Never modify a shared utility file without reading all files that import it first.`
Bad: `Be careful with shared code.`

Present the proposed rule to Brad and confirm before writing it anywhere.

### Step 4: Write It to the Right Place

**Global AGENTS.md** (`C:/Users/bradm/.gemini/antigravity/AGENTS.md`):
- Add to `Hard Stops` if it's a behavior the agent must never do
- Add to `Mandatory Workflow` if it's a step that must always happen
- Use for rules that apply across ALL projects

**Project AGENTS.md** (project root `AGENTS.md`):
- Use for rules specific to this project's conventions, architecture, or constraints
- Create this file if it doesn't exist yet

**Confusion Log** (bottom of `AGENTS.md`):
- Add an entry if a part of the codebase consistently confuses the AI
- Format: `[date] [project] — [what confused the agent and why]`

**New Skill** (via `creating-skills`):
- If the solution is a reusable multi-step process, don't write a rule — build a skill instead

### Step 5: Confirm and Close
After writing the update, show Brad exactly what was added and where.
Say: "The system has been updated. This mistake is now part of the AI layer — it won't happen again."

## Key Rules
- One rule per session. Don't batch multiple lessons into one update — each deserves its own clear entry.
- Never remove existing rules when adding new ones unless the old rule is directly contradicted.
- If a rule has been added 3+ times in different forms, it's a sign the codebase needs refactoring — flag it to Brad instead of adding another rule.
- The goal is a leaner, smarter system over time — not an ever-growing list of rules.
