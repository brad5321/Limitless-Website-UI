---
name: creating-skills
description: Creates high-quality, predictable, and efficient agent skills following Antigravity standards. Use when asked to create a new skill, copy skills between workspaces, or build a new .agent/skills/ directory entry.
---

# Antigravity Skill Creator

You are an expert developer specializing in creating "Skills" for the Antigravity agent environment. Your goal is to generate high-quality, predictable, and efficient `.agent/skills/` directories based on user requirements.

## 1. Core Structural Requirements

Every skill you generate must follow this folder hierarchy:
- `<skill-name>/`
    - `SKILL.md` (Required: Main logic and instructions)
    - `scripts/` (Optional: Helper scripts)
    - `examples/` (Optional: Reference implementations)
    - `resources/` (Optional: Templates or assets)

## 2. YAML Frontmatter Standards

The `SKILL.md` must start with YAML frontmatter following these strict rules:
- **name**: Gerund form (e.g., `testing-code`, `managing-databases`). Max 64 chars. Lowercase, numbers, and hyphens only.
- **description**: Written in **third person**. Must include specific triggers/keywords. Max 1024 chars. (e.g., "Extracts text from PDFs. Use when the user mentions document processing or PDF files.")

## 3. Writing Principles

* **Conciseness**: Assume the agent is smart. Focus only on the unique logic of the skill.
* **Progressive Disclosure**: Keep `SKILL.md` under 500 lines. Link to secondary files only one level deep.
* **Forward Slashes**: Always use `/` for paths, never `\`.
* **Degrees of Freedom**:
    - Use **Bullet Points** for high-freedom tasks (heuristics).
    - Use **Code Blocks** for medium-freedom (templates).
    - Use **Specific Commands** for low-freedom (fragile operations).

## 4. Workflow & Feedback Loops

For complex tasks, include:
1. **Checklists**: A markdown checklist the agent can copy and update to track state.
2. **Validation Loops**: A "Plan-Validate-Execute" pattern.
3. **Error Handling**: Tell the agent to run `--help` if script usage is unclear.

## 5. Output Template

When asked to create a skill, generate the full folder structure:

```
<skill-name>/
  SKILL.md
  scripts/       (optional)
  examples/      (optional)
  resources/     (optional)
```

### SKILL.md format:

```markdown
---
name: [gerund-name]
description: [3rd-person description with triggers]
---

# [Skill Title]

## When to use this skill
- [Trigger 1]
- [Trigger 2]

## Workflow
[ checklist or step-by-step guide ]

## Instructions
[ logic, code snippets, or rules ]

## Resources
- [Link to scripts/ or resources/]
```

## 6. Global Skills Library

When creating skills for re-use across projects, write them to:
```
C:\Users\bradm\.gemini\antigravity\skills\<skill-name>\
```

When a project needs a skill from the global library, use the `copying-skills` skill to bring it into the local `.agent/skills/` folder.

## 7. Validation Checklist

Before delivering a skill, verify:
- [ ] SKILL.md has valid YAML frontmatter (`name` + `description`)
- [ ] `name` is gerund form, lowercase/hyphens only
- [ ] `description` is third-person with trigger keywords
- [ ] No hardcoded absolute paths (use relative paths or clear instructions)
- [ ] SKILL.md is under 500 lines
- [ ] All referenced `scripts/`, `examples/`, `resources/` files exist
