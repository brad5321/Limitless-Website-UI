---
name: dispatching-parallel-agents
description: Strategy for executing multiple independent tasks simultaneously to save time. Use ONLY when tasks are fully isolated (e.g., fixing unrelated bugs, creating separate components).
---

# Dispatching Parallel Agents

**Goal:** Execute multiple unrelated tasks concurrently to drastically reduce wait time.

## 🛑 CRITICAL SAFETY CHECK
Before using this skill, verify that the request meets **ALL** of the following:
1.  **Independence:** Are the tasks completely unrelated? (e.g., File A vs. File B)
2.  **No Shared State:** Can Task 1 complete without *any* input from Task 2?
3.  **No Collision:** Will the agents edit different files? (Avoid editing the same file).
4.  **Stable Environment:** Is the core architecture stable? (Avoid if one task changes foundational logic).

## When to Use
- **Multiple Independent Bug Fixes**: Unrelated fixes in different parts of the app.
- **Bulk Creation**: Creating multiple separate components or files.
- **Maintenance**: Updating multiple independent modules (e.g., different scrapers).

## When NOT to Use
- **Dependencies**: Task B needs Task A to be finished first.
- **Refactoring**: Changing shared utilities or fundamental types.
- **Debugging Chains**: Investigating a flow where causes are unknown.

## Execution Pattern
1.  **Identify Independent Domains**: Group requests into isolated buckets.
2.  **Dispatch Focused Agents**: Spin up conceptual "sub-agents" with a limited scope (specific file/folder).
3.  **Review & Integrate**: Wait for all tasks to complete and run total system tests.

## Example Prompt
*"I have identified 3 independent tasks. Please execute them in parallel using the `dispatching-parallel-agents` pattern:*
1.  *Agent A: Fix the typo in `login.tsx`*
2.  *Agent B: Update colors in `tailwind.config.js`*
3.  *Agent C: Add a new column to the `inventory` table definition."*
