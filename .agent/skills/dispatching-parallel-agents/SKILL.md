---
name: dispatching-parallel-agents
description: Strategy for executing multiple independent tasks simultaneously to save time. Covers code changes, codebase research, and web research. Use when tasks are fully isolated and can run concurrently.
---

# Dispatching Parallel Agents

**Goal:** Execute multiple unrelated tasks concurrently to drastically reduce wait time. This applies to both **implementation tasks** (editing files) and **research tasks** (scanning the codebase or searching the web).

---

## 🛑 CRITICAL SAFETY CHECK
Before dispatching, verify the request meets **ALL** of the following:
1.  **Independence:** Are the tasks completely unrelated? (e.g., File A vs. File B, Topic A vs. Topic B)
2.  **No Shared State:** Can Task 1 complete without *any* input from Task 2?
3.  **No Collision:** Will the agents edit or write to different files?
4.  **Stable Environment:** Is the core architecture stable? (Avoid if one task changes foundational logic).

---

## When to Use

### Implementation Tasks
- **Multiple Independent Bug Fixes**: Unrelated fixes in different parts of the app.
- **Bulk Creation**: Creating multiple separate components or files.
- **Maintenance**: Updating multiple independent modules (e.g., different scrapers).

### Research Tasks
- **Codebase Scanning**: Exploring multiple unrelated directories, files, or subsystems simultaneously (e.g., scan `src/components/` while scanning `src/hooks/`).
- **Web Research**: Running multiple parallel web searches on unrelated topics (e.g., researching a library's API while researching a competitor's pricing).
- **Mixed Research**: One agent scans the codebase for context while another searches the web for relevant documentation or best practices.

---

## When NOT to Use
- **Dependencies**: Task B needs Task A's output before it can start.
- **Refactoring**: Changing shared utilities or fundamental types that multiple tasks depend on.
- **Debugging Chains**: Investigating a sequential flow where the cause is unknown.
- **Synthesis Required First**: If the research results need to be combined before any action can be taken, gather them in parallel but synthesize before acting.

---

## Execution Patterns

### Pattern 1 — Parallel Implementation
1.  **Identify Independent Domains**: Group code change requests into isolated file/folder buckets.
2.  **Dispatch Focused Agents**: Each agent gets a narrow, specific scope (one file or one feature area).
3.  **Review & Integrate**: Wait for all agents to complete, then run tests.

### Pattern 2 — Parallel Codebase Research
Use when Brad asks to "scan the codebase" for multiple independent questions.

1.  **Decompose the research question** into independent sub-questions, each targeting a different part of the codebase.
2.  **Dispatch one browser/file-reading sub-agent per sub-question**, with a specific directory or file list to scan.
3.  **Synthesize results** once all agents return findings, then report a unified answer.

**Example trigger phrases:** *"scan the codebase for...", "find all the places where...", "audit the components for..."*

### Pattern 3 — Parallel Web Research
Use when Brad asks for research on multiple unrelated topics.

1.  **Break the request into independent search queries** (one per topic or question).
2.  **Dispatch one web-search sub-agent per query** with a focused search prompt.
3.  **Synthesize findings** into a single coherent report once all agents complete.

**Example trigger phrases:** *"research...", "look up...", "find best practices for... and also compare..."*

### Pattern 4 — Hybrid Research (Codebase + Web)
Use when understanding the current codebase state AND external context are both needed before acting.

1.  **Agent A**: Scans the relevant part of the codebase.
2.  **Agent B**: Searches the web for relevant documentation, libraries, or competitor examples.
3.  **Merge findings** before writing any implementation plan.

---

## Example Prompts

**Implementation:**
*"I have 3 independent tasks. Run them in parallel:*
1.  *Agent A: Fix the typo in `login.tsx`*
2.  *Agent B: Update colors in `tailwind.config.js`*
3.  *Agent C: Add a new column to the `inventory` table definition."*

**Codebase Research:**
*"Scan the codebase in parallel: Agent A checks all components in `src/components/` for hardcoded colors. Agent B checks `src/hooks/` for any console.log statements left in."*

**Web Research:**
*"Research in parallel: Agent A finds the best React animation libraries in 2026. Agent B finds how competitors in the dealership SaaS space position their pricing pages."*
