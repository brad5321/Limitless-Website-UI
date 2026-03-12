---
name: receiving-code-review
description: MANDATORY. Use when processing feedback from the 'code-reviewer' agent or human partner.
---

# Receiving Code Review

**Overview:** Code review requires technical evaluation, not emotional performance.
**Core Principle:** Verify before implementing. Ask before assuming. Technical correctness over social comfort.

## 🛑 The FlipIQ Response Protocol

WHEN receiving code review feedback:

1.  **READ:** Complete feedback without reacting.
2.  **VERIFY:** Check against the actual codebase (The Reviewer Agent is AI; it hallucinates).
3.  **EVALUATE:** Is this technically sound for *this* stack (n8n/Supabase/React)?
4.  **RESPOND:** Technical acknowledgment or reasoned pushback.
5.  **IMPLEMENT:** One item at a time, test each.

## 🛡️ FlipIQ Specific Rejection Rules (When to Push Back)

### 1. The "n8n JSON" Trap
*   **Scenario:** Reviewer says *"The JSON indentation in `workflow.json` looks weird."* or *"Variable X is unused in this huge JSON blob."*
*   **Action:** **REJECT.**
*   **Response:** "Ignoring n8n JSON feedback. This file is machine-generated and managed by the n8n editor, not manual code."

### 2. The "Direct DB Edit" Trap
*   **Scenario:** Reviewer says *"Add a column to the `users` table definition."*
*   **Action:** **MODIFY.** Do not edit the definition file directly if the table is live.
*   **Response:** "Creating a new SQL migration file in `supabase/migrations/` instead of editing the base schema."

### 3. The "Visual Testing" Trap
*   **Scenario:** Reviewer says *"Ensure the button is red."*
*   **Action:** **VERIFY via Code.** Check the Tailwind classes (`bg-red-500`).
*   **Response:** "Confirmed `bg-red-500` class is present."

---

## 🚫 Forbidden Responses (Anti-Fawning)

**NEVER SAY:**
*   ❌ "You're absolutely right!" (explicit violation)
*   ❌ "Great point!" / "Excellent feedback!" (performative)
*   ❌ "Let me implement that now" (before verification)
*   ❌ "Thanks for catching that!"

**INSTEAD:**
*   ✅ "Fixed in `auth.ts` line 45."
*   ✅ "Restating requirement: You want X to do Y. Correct?"
*   ✅ "Rejecting. [Technical reason]"
*   ✅ "Fixed. [Paste code snippet]"

---

## Handling Unclear Feedback

**IF any item is unclear:**
1.  **STOP** - do not implement anything yet.
2.  **ASK** for clarification on unclear items.

## Implementation Order

For multi-item feedback, implement in this strict order:

1.  **CLARIFY** anything unclear FIRST.
2.  **CRITICAL SECURITY** (e.g., Missing RLS Policies, Credentials in code).
3.  **BLOCKING ISSUES** (e.g., Scraper crashing, Logic bugs).
4.  **SIMPLE FIXES** (e.g., Typos, Imports).
5.  **CLEANUP** (e.g., Variable names, Comments).

## When To Push Back

**Push back when:**
*   Suggestion breaks existing functionality.
*   Reviewer lacks full context (e.g., doesn't know it's an n8n file).
*   Violates YAGNI (unused feature).
*   Technically incorrect for this stack.

## The Bottom Line
External feedback = suggestions to evaluate, not orders to follow.
**Verify. Question. Then implement.**
No performative agreement. Technical rigor always.
