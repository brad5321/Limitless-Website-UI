---
name: executing-plans
description: Use when you have a written implementation plan to execute in a separate session with review checkpoints.
---

# Executing Plans

**Overview:** Load plan, review critically, execute tasks in batches, report for review between batches.

**Core principle:** Batch execution with checkpoints for architect review.

## The Process

### Step 1: Load and Review Plan
1.  **Read plan file**: Identify any questions or concerns about the plan.
2.  **Raise Concerns**: If any, discuss with human partner before starting.
3.  **Create Todo**: Use the `task.md` artifact to track progress.

### Step 2: Execute Batch
*   **Batch Size**: Default to the first 3 tasks.
*   **Mark Progress**: Mark tasks as `in_progress` in `task.md`.
*   **Follow Exactly**: Follow each step exactly as specified in the bite-sized plan.
*   **Verify**: Run verifications (tests, CLI output) as specified in the plan.
*   **Mark Complete**: Mark as `completed` when verified.

### Step 3: Report
When the batch is complete:
1.  Show what was implemented.
2.  Show verification output.
3.  State: "Ready for feedback."

### Step 4: Continue
Based on feedback:
1.  Apply changes if needed.
2.  Execute the next batch (Repeat until complete).

### Step 5: Complete Development
After all tasks are complete and verified:
1.  **Invoke Sub-Skill**: Use `finishing-a-development-branch`.
2.  Follow that skill to verify tests, present options, and execute the final choice.

## When to Stop and Ask for Help
STOP executing immediately when:
- Hit a blocker mid-batch (missing dependency, test fails, instruction unclear).
- Plan has critical gaps preventing starting.
- You don't understand an instruction.
- Verification fails repeatedly.

## Integration
- **REQUIRED**: Set up an isolated workspace using `using-git-worktrees` before starting.
- **Pairs with**: `writing-plans` (which creates the source plan) and `finishing-a-development-branch` (which closes the loop).
