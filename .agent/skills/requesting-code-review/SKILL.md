---
name: requesting-code-review
description: MANDATORY before merging. Dispatches a 'code-reviewer' subagent to verify work meets requirements.
---

# Requesting Code Review

**Core Principle:** Review early, review often. Catch issues before they cascade.

## 🚦 When to Request Review (FlipIQ Rules)

### ✅ MANDATORY REVIEW FOR:
* **React/Vite Code:** (`.tsx`, `.ts`, `.css`) - Check for performance, hooks rules, and responsiveness.
* **Supabase/SQL:** (`.sql`, database definitions) - Check for security (RLS policies) and indexing.
* **Python Scripts:** (`.py`) - Check for error handling and type safety.

### ❌ DO NOT REVIEW (Skip):
* **n8n Workflow Files:** (`.json`) - These are machine-readable. Review the *logic* in the n8n editor, not the code.
* **Lock Files:** (`package-lock.json`).

## How to Request

1.  **Get git SHAs:**
    ```bash
    BASE_SHA=$(git rev-parse HEAD~1)
    HEAD_SHA=$(git rev-parse HEAD)
    ```

2.  **Dispatch Code Reviewer:**
    Use the `code-reviewer` subagent with this template:
    * **WHAT_WAS_IMPLEMENTED:** (e.g., "Added VIN Scanner Component")
    * **PLAN:** (e.g., "Task 2 from the Recon Plan")
    * **FILES:** (List the specific files to review)

3.  **Act on Feedback:**
    * 🔴 **Critical:** Fix immediately (e.g., Security leaks, infinite loops).
    * 🟡 **Important:** Fix before next task (e.g., Missing error handling).
    * 🟢 **Minor:** Note for cleanup (e.g., Variable naming).

## Red Flags (Stop if you see these)
* Skipping review because "it's a small change." (Small changes break production).
* Ignoring "Critical" feedback from the reviewer.
* Reviewing `n8n` JSON files manually.
