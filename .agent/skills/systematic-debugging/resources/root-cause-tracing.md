# Root Cause Tracing: The Backward Technique

When an error occurs deep in a call stack, do not fix it where it throws. Trace it back to the source.

## The Process

1.  **Identify the Bad Value**: What specific variable is null, undefined, or incorrect?
2.  **Find the Immediate Source**: Look at the function that threw the error. Where did it get that value?
    - Is it a parameter?
    - Is it from a variable assignment?
    - Is it a return value from another function call?
3.  **Trace Up the Stack**: Move one level up the call stack to the caller.
    - Find the line where the value was passed or generated.
    - Check if the value was already "bad" at that point.
4.  **Repeat Until the Origin**: Continue moving up the stack until you find the point where the value was first created or became corrupted (e.g., a database query that returned empty, a missing API response field, or an incorrect mathematical operation).
5.  **Fix at the Origin**: Apply the fix at this source location.

## Why this works
- **Prevents "Null checks everywhere"**: Instead of adding `if (x)` in 10 different functions, you fix the one place that produced the bad `x`.
- **Ensures Data Integrity**: You address why the system state became invalid rather than just hiding the symptom.
- **Deeper Understanding**: You learn how data flows through the system.
