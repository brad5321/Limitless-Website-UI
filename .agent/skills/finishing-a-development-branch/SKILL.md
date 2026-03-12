---
name: finishing-a-development-branch
description: Use when implementation is complete. Guides cleanup, merging, and worktree deletion.
---

# Finishing a Development Branch

**Overview:** Guide completion of development work by presenting clear options and handling chosen workflow.
**Core Principle:** Verify tests → Present options → Execute choice → Clean up.

## The Process

### Step 1: Verify Tests (FlipIQ Hybrid Rule)

**A. For React/Vite, Python, or Supabase Code:**
* **Action:** Run the project's test suite (`npm test`, `pytest`, etc.).
* **Result:** Stop if tests fail. Report failures. Do not proceed.

**B. For n8n Workflows (`.json`) or Documentation (`.md`):**
* **Action:** Skip CLI tests.
* **Verification:** Ask the user if they have manually verified the workflow execution.

### Step 2: Determine Base Branch
Identify if the branch split from `main`, `master`, or another common base branch.

### Step 3: Present Options
Present exactly these 4 options:
1.  **Merge locally**: Merge to main and delete this branch/worktree.
2.  **Push and create a Pull Request**: Push to origin, create PR, keep worktree for feedback.
3.  **Keep as-is**: Do nothing (preserve worktree).
4.  **Discard**: Permanently delete this worktree and branch.

### Step 4: Execute Choice
- **Merge locally**: Checkout base, pull, merge, verify tests, delete feature branch, cleanup worktree.
- **Push and Create PR**: Push branch, create PR with summary and test plan.
- **Keep As-Is**: Report that the worktree is preserved.
- **Discard**: Confirm with the user ("Type 'discard' to confirm"), checkout base, delete branch, cleanup worktree.

### Step 5: Cleanup Worktree
For Merge and Discard options: If inside a worktree, move out of the folder and run `git worktree remove <path> --force`.

## Common Mistakes
- **Skipping test verification**: Merging broken code.
- **Deleting Worktree on PR**: Losing the environment needed to fix review comments.
- **No Discard Confirmation**: Accidental data loss.

## Integration
- Called by **subagent-driven-development**.
- Pairs with **using-git-worktrees** for cleanup.
