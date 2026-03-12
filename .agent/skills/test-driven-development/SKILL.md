---
name: test-driven-development
description: MANDATORY for code logic. Use when implementing any feature or bugfix, BEFORE writing implementation code.
---

# Test-Driven Development (TDD)

**Overview:** Write the test first. Watch it fail. Write minimal code to pass.
**Core Principle:** If you didn't watch the test fail, you don't know if it tests the right thing.

## 🚦 When to Use (FlipIQ Hybrid Rules)

### ✅ MANDATORY TDD (The "Code First" World)
* **React Logic:** `calculateProfit.ts`, `vinDecoder.ts`, complex hooks.
    * *Why:* Logic must be verified via `npm test` before building UI.
* **Supabase Edge Functions:** TypeScript backends and complex DB calculations.
* **Python Scripts:** Scrapers, Data Analysis tools, AI agents.
* **Bug Fixes:** Always write a failing test that reproduces the bug before fixing it.

### ❌ NO TDD REQUIRED (The "Low Code" World)
* **n8n Workflows:** Test via "Execute Workflow" and JSON verification.
* **Database Schema:** (SQL migrations are verified by running them).
* **Visual Styling:** (CSS/Tailwind tweaks are verified via `localhost`).
* **Simple UI Components:** (Static buttons, headers, wrappers).

---

## The Iron Law
**NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST (For Mandatory Categories)**

1.  Write code before the test? **Delete it.** Start over.
2.  Don't keep it as "reference".
3.  Implement fresh from tests. Period.

## Red-Green-Refactor Cycle

### 1. 🔴 RED - Write Failing Test
Write one minimal test showing what should happen.
- **Example:** `expect(calculateProfit(1000, 500)).toBe(500);`
- **Verify:** Run `npm test`. Confirm it fails (and not because of a typo).

### 2. 🟢 GREEN - Minimal Code
Write simplest code to pass the test.
- **Rule:** Don't add features, refactor, or "improve" beyond what the test asks for.
- **Verify:** Run `npm test`. Confirm it passes.

### 3. 🔵 REFACTOR - Clean Up
After green only:
- Remove duplication.
- Improve variable names.
- **Verify:** Tests must stay green.

---

## Common Rationalizations (Don't use these)
- *"I'll write tests after to verify it works."* (No. Tests written after represent what you built, not what you needed.)
- *"It's too simple to test."* (Simple code breaks. Test takes 30 seconds.)
- *"I already manually tested it."* (Manual testing is ad-hoc and unrepeatable.)
- *"Deleting my code is wasteful."* (Keeping unverified code is technical debt.)

## Verification Checklist
Before marking work complete:
- [ ] Every new function/method has a test.
- [ ] Watched each test fail before implementing.
- [ ] All tests pass (`npm test` exits with 0).
- [ ] Output is pristine (no errors/warnings).

## Final Rule
**Production code → Test exists and failed first.**
Otherwise → It is not TDD.
