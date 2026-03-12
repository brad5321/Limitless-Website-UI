# Antigravity Global Skills Library

**Location:** `C:\Users\bradm\.gemini\antigravity\skills\`

This is the **master skills library** for all Antigravity workspaces and projects. To add any skill to a project, use the `copying-skills` skill to copy it into `<project-root>\.agent\skills\`.

---

## Available Skills

| Skill | Trigger | Description |
|-------|---------|-------------|
| [brainstorming](brainstorming/SKILL.md) | New feature, redesign, adding functionality | Ensures every creative task undergoes context exploration, clarification, and design approval before implementation |
| [copying-skills](copying-skills/SKILL.md) | Copy skill, new workspace, publish skill | Copies skills between the global library and project workspaces |
| [creating-skills](creating-skills/SKILL.md) | Create a skill, build a skill, new skill | Creates high-quality, predictable agent skills following Antigravity standards |
| [dispatching-parallel-agents](dispatching-parallel-agents/SKILL.md) | Parallel tasks, independent bugs, bulk creation | Executes multiple fully isolated tasks simultaneously to save time |
| [executing-plans](executing-plans/SKILL.md) | Execute plan, run plan, implement plan | Loads a written implementation plan and executes it in batches with review checkpoints |
| [finishing-a-development-branch](finishing-a-development-branch/SKILL.md) | Implementation complete, merge branch, PR | Guides cleanup, merging, and worktree deletion after implementation |
| [handling-errors](handling-errors/SKILL.md) | Error handling, robust API, reliability | Implements error handling patterns including exceptions, Result types, and propagation |
| [receiving-code-review](receiving-code-review/SKILL.md) | Code review received, reviewer feedback | MANDATORY — Processes feedback from a code reviewer with technical rigor |
| [requesting-code-review](requesting-code-review/SKILL.md) | Before merging, code review, dispatch reviewer | MANDATORY before merging — dispatches a code-reviewer subagent |
| [systematic-debugging](systematic-debugging/SKILL.md) | Test failure, bug, unexpected behavior, production issue | Rigorous four-phase debugging framework to find and fix root causes |
| [test-driven-development](test-driven-development/SKILL.md) | Implement feature, fix bug, write tests first | MANDATORY for code logic — write the test before writing implementation code |
| [meeting-prep-dashboard](meeting-prep-dashboard/SKILL.md) | Meeting prep, discovery call prep, sales intel, company research | Full pipeline: deep NotebookLM research → briefing, competitive intel, quiz, flashcards, infographic, audio podcast → premium glassmorphic HTML dashboard |
| [ui-ux-pro-max](ui-ux-pro-max/SKILL.md) | Design, build UI, landing page, dashboard, color palette | 67 styles, 96 palettes, 57 font pairings across 13 stacks. Comprehensive UI/UX design intelligence |

---

## How to Use in a Project

**Copy one skill:**
```powershell
robocopy "C:\Users\bradm\.gemini\antigravity\skills\<skill-name>" "<project-root>\.agent\skills\<skill-name>" /E
```

**Copy all skills:**
```powershell
robocopy "C:\Users\bradm\.gemini\antigravity\skills" "<project-root>\.agent\skills" /E /XF "Skills.md"
```

Or use the [copying-skills](copying-skills/SKILL.md) skill for guided assistance.

---

## Adding New Skills

1. Create the skill in the global library using [creating-skills](creating-skills/SKILL.md)
2. Add a row to the **Available Skills** table above
3. Optionally copy it to any active projects using [copying-skills](copying-skills/SKILL.md)
