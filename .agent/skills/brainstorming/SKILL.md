---
name: brainstorming
description: Ensures every creative task undergoes context exploration, clarification, and design approval before implementation. Use before creating features, components, or modifying behavior.
---

# Brainstorming Ideas Into Designs

You MUST use this skill before any creative work—creating features, building components, adding functionality, or modifying behavior. It explores user intent, requirements, and design before any code is written.

## When to use this skill
- Starting a new feature or project.
- Redesigning an existing component.
- Adding complex functionality.
- Before **any** implementation skill (except `writing-plans`).

## Workflow
You MUST create a task for each of these items in your `task.md` and complete them in order:

1.  **Explore project context**: Check existing files, documentation, and recent commits to understand the landscape.
2.  **Ask clarifying questions**: Ask questions **one at a time**. Focus on purpose, constraints, and success criteria.
3.  **Propose 2-3 approaches**: Present options conversationally with trade-offs and your recommended approach.
4.  **Present design sections**: Present the design in segments (Architecture, UI/UX, Data Flow). Get user approval after **each** section.
5.  **Write design doc**: Save the final validated design to `docs/plans/YYYY-MM-DD-<topic>-design.md`.
6.  **Transition to implementation**: ONLY invoke the `writing-plans` skill once the design doc is committed.

## Key Principles
- **One question at a time**: Do not overwhelm the user with multiple questions in one message.
- **Multiple choice preferred**: Give the user options to choose from when possible.
- **YAGNI (You Ain't Gonna Need It)**: Ruthlessly remove unnecessary features from all designs.
- **No Implementation actions**: Do NOT write code, scaffold projects, or invoke implementation skills until a design is approved.
- **Scale to complexity**: If the project is simple, the design should be short (a few sentences), but it MUST be presented and approved.

## Instructions
- **Anti-Pattern**: Avoid saying "This is too simple to need a design." Every change requires a shared mental model.
- **Documentation**: Use the [Design Template](resources/design-template.md) for the final document.
- **Terminal State**: The only skill you are allowed to invoke after this is `writing-plans`.

## Resources
- [Design Template](resources/design-template.md)
