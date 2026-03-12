---
name: systematic-debugging
description: Implements a rigorous four-phase debugging framework to find and fix root causes. Use for test failures, production bugs, or unexpected behavior.
---

# Systematic Debugging

Random fixes waste time and create new bugs. Quick patches mask underlying issues.

**The Iron Law:** NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST.

## When to use this skill
Use for ANY technical issue:
- Test failures
- Bugs in production or unexpected behavior
- Performance problems
- Build or integration failures

## Workflow
You MUST complete each phase before proceeding to the next:

### Phase 1: Root Cause Investigation
**Find where it breaks before touching code:**
1.  **Read Error Messages**: Note file paths, line numbers, and error codes.
2.  **Reproduce Consistently**: Determine the exact steps to trigger the bug.
3.  **Check Recent Changes**: Look at `git diff` and recent commits.
4.  **Instrument Component Boundaries**: Log what data enters/exits each component to find the failing layer.
5.  **Trace Data Flow**: Use [Backward Tracing](resources/root-cause-tracing.md) for deep stack errors.

### Phase 2: Pattern Analysis
**Find the pattern before fixing:**
1.  **Find Working Examples**: Locate similar code that works.
2.  **Compare Against References**: Read reference implementations completely.
3.  **Identify Differences**: Note every difference between working and broken paths.

### Phase 3: Hypothesis and Testing
**Use the scientific method:**
1.  **Form Single Hypothesis**: "I think X is the root cause because Y."
2.  **Test Minimally**: Make the SMALLEST possible change to test the hypothesis.
3.  **Verify**: If it didn't work, form a NEW hypothesis. Don't stack fixes.

### Phase 4: Implementation
**Fix at the source, not the symptom:**
1.  **Implement the Fix**: Apply the permanent solution based on the proven hypothesis.
2.  **Verify Fix**: Run reproduction steps and existing tests.
3.  **Refactor**: Clean up the fix and any diagnostic code.

## Resources
- [Root Cause Tracing Guide](resources/root-cause-tracing.md)
