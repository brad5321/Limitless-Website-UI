---
name: feature-planning
description: Translates an approved brainstorming design into a tight, scoped implementation plan with phases, task lists, and success criteria. Use after brainstorming is approved and before any code is written or executing-plans is triggered.
---

# Feature Planner

Brainstorming produces a design. This skill turns that design into an executable plan — specific phases, ordered tasks, and clear criteria for knowing when each phase is done.

**The Iron Law:** No implementation begins until the plan is written, reviewed, and approved by Brad.

## When to use this skill
- After `brainstorming` design doc is approved
- Before triggering `executing-plans`
- When scoping a specific feature or phase from the PRD
- Any time work needs to be broken into ordered, trackable steps

## Workflow

### Step 1: Load Context
Read in this order:
1. `docs/prd.md` — understand the full project scope
2. The approved design doc in `docs/plans/` — understand what was designed
3. Any existing plan files — avoid duplicating completed work

If either the PRD or design doc is missing, stop and tell Brad which one is needed before continuing.

### Step 2: Confirm the Scope
Ask Brad one question: "Which feature or phase from the PRD are we planning right now?"

Once confirmed, restate it back: "We're planning [X]. Everything else stays out of scope for this plan."

Get a yes before continuing.

### Step 3: Write the Feature Plan
Save to `docs/plans/YYYY-MM-DD-<feature-name>-plan.md` using this structure:

```markdown
# Feature Plan: [Feature Name]

**Date:** [YYYY-MM-DD]
**PRD Reference:** [Which section of the PRD this covers]
**Status:** Ready for Execution

---

## Scope
**In scope:** [Exactly what this plan covers]
**Out of scope:** [What is explicitly excluded — even if related]

---

## Phase 1 — [Name]
**Goal:** [One sentence on what this phase achieves]
**Success Criteria:** [How we know this phase is complete]

### Tasks
- [ ] [Atomic task — one clear action]
- [ ] [Atomic task]
- [ ] [Atomic task]

### Tests Required
- [ ] [What must be verified before moving to Phase 2]

---

## Phase 2 — [Name]
**Goal:** [One sentence]
**Success Criteria:** [How we know this phase is complete]

### Tasks
- [ ] [Atomic task]
- [ ] [Atomic task]

### Tests Required
- [ ] [What must be verified before moving to Phase 3]

---

## Definition of Done
The feature is complete when:
- [ ] All phases are complete
- [ ] All tests pass
- [ ] Brad has done manual review and approved
- [ ] Code review is requested via `requesting-code-review`
```

### Step 4: Review the Plan with Brad
Present the plan and ask:
"Does this look right? Any tasks missing, phases in the wrong order, or scope that needs adjusting?"

Apply any changes before proceeding.

### Step 5: Transition to Execution
Once Brad approves, say:
"Plan is saved at `docs/plans/[filename]`. Trigger `executing-plans` and point it at this file to begin."

Do NOT begin execution yourself. Hand off cleanly.

## Key Rules
- Tasks must be atomic — one action per task, completable in a single sitting
- Every phase must have success criteria — "done" is not a success criterion
- Every phase must have at least one test requirement
- Scope boundaries are non-negotiable — if Brad asks to add something mid-plan, note it as a future phase, not an addition to this one
- Phases must be ordered by dependency — Phase 2 cannot start until Phase 1's tests pass
