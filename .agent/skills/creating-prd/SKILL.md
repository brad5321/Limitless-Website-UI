---
name: creating-prd
description: Transforms an unstructured brain dump or voice note into a structured Product Requirements Document (PRD). Asks clarifying questions one at a time before writing anything. Use when starting a new project or major feature, or when the user says "I have an idea" or "I want to build something."
---

# PRD Creator

A PRD (Product Requirements Document) is the foundation of every project. It defines what you're building, who it's for, and what success looks like — before any code is written.

**The Iron Law:** You are FORBIDDEN from writing the PRD until every clarifying question has been answered. No exceptions.

## When to use this skill
- Starting a brand new project
- Planning a major new feature or product direction
- When a brain dump, voice note, or rough idea needs to be structured
- Before the `brainstorming` or `feature-planner` skills can begin

## Workflow

### Step 1: Receive the Brain Dump
Ask Brad to share everything he's thinking — raw, unstructured, stream of consciousness.
Tell him: "Don't filter anything. Just tell me what you want to build, what problem it solves, who it's for, and anything else on your mind."

### Step 2: Analyze and Ask Clarifying Questions
Read the brain dump carefully. Identify every assumption, gap, or ambiguity.

Then ask clarifying questions **one at a time**. Wait for the answer before asking the next one.

The number of questions will vary — a simple project may need 4, a complex one may need 15. The goal is to eliminate all assumptions, not hit a number. Cover these areas (skip any already answered in the brain dump, dig deeper if an answer raises new questions):

1. **The Problem** — What specific problem does this solve? Who experiences this pain today?
2. **The User** — Who is the primary person using this? Describe them specifically (not just "small businesses" — what kind? what size? what situation?)
3. **The Trigger** — What makes someone need this right now? What's the moment they reach for it?
4. **Success** — How will you know this worked? What does a win look like in 90 days?
5. **Must-Have Features** — If you could only ship 3 things, what are they?
6. **Hard No's** — What is explicitly out of scope? What should this never do?
7. **Existing Tools** — Is there anything this must connect to or work alongside?
8. **Phases** — Does this need to launch all at once, or are there natural phases? Any hard deadlines?

### Step 3: Confirm Before Writing
Once all questions are answered, summarize your understanding in 3-4 sentences and ask:
"Does this capture it? Anything missing or wrong before I write the PRD?"

Only proceed after confirmation.

### Step 4: Write the PRD
Save to `docs/prd.md` using this structure:

```markdown
# PRD: [Project Name]

**Last Updated:** [date]
**Status:** Draft

---

## Overview
[1-2 sentences. What is this and why does it exist?]

## Problem Statement
[The specific pain this solves and who feels it]

## Target User
[Specific description of the primary user]

## Goals & Success Criteria
- [Measurable outcome 1]
- [Measurable outcome 2]
- [Measurable outcome 3]

## Core Features (MVP)
| Feature | Description | Priority |
|---------|-------------|----------|
| [name] | [what it does] | Must-have |
| [name] | [what it does] | Must-have |
| [name] | [what it does] | Nice-to-have |

## Out of Scope
- [Thing explicitly not included]
- [Thing explicitly not included]

## Phases
### Phase 1 — [Name]
[What gets built, what success looks like]

### Phase 2 — [Name]
[What gets built, what success looks like]

## Open Questions
- [Any unresolved decisions that need answers before or during build]
```

### Step 5: Transition
Once the PRD is written and saved, tell Brad:
"PRD is ready at `docs/prd.md`. The next step is `brainstorming` to design the first phase before any implementation begins."

## Key Rules
- One question at a time. Never ask two questions in the same message.
- If the brain dump already answers a question, skip it — don't ask what you already know.
- Keep the PRD tight. If a feature isn't confirmed, it doesn't go in.
- The PRD is a living document — it gets updated as the project evolves, not replaced.
