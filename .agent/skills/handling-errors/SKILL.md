---
name: handling-errors
description: Guides through implementing error handling patterns including exceptions, Result types, and propagation. Use when designing robust APIs or improving application reliability.
---

# Handling Errors

Build resilient applications with robust error handling strategies that gracefully handle failures and provide excellent debugging experiences.

## When to use this skill
- Implementing error handling in new features
- Designing error-resilient APIs
- Debugging production issues
- Improving application reliability
- Creating better error messages for users and developers
- Implementing retry and circuit breaker patterns
- Handling async/concurrent errors

## Workflow
1.  **Identify Failure modes**: Determine what could go wrong (Network, Validation, Logic).
2.  **Categorize**: Is it Recoverable (retry/fallback) or Unrecoverable (crash/log)?
3.  **Choose Pattern**: Use Exceptions for unexpected issues, Result types for expected logic flow failures.
4.  **Implement Propagation**: Use language-specific operators or patterns (e.g., `?` in Rust, `if err != nil` in Go).
5.  **Add Context**: Ensure errors carry meaningful metadata and stack traces.
6.  **Verify**: Test failure scenarios and ensure graceful degradation.

## Core Concepts
- **Fail Fast**: Validate early and exit.
- **Circuit Breaker**: Prevent cascading failures in distributed systems.
- **Graceful Degradation**: Provide fallbacks when primary paths fail.

## Language Patterns
- [Python Examples](examples/python_patterns.py): Exception hierarchies and decorators.
- [TypeScript Examples](examples/typescript_patterns.ts): Custom Error classes and Result types.
- [Rust Examples](examples/rust_patterns.rs): Result and Option types.
- [Go Examples](examples/go_patterns.go): Explicit error returns and wrapping.

## Resources
- [Error Handling Checklist](resources/error-handling-checklist.md)
- [Error Message Guide](resources/error-message-guide.md)
