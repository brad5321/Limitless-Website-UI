# Error Handling Review Checklist

- [ ] **Fail Fast**: Are inputs validated at the entry point of the function?
- [ ] **Preserve Context**: Do exceptions include relevant metadata (user IDs, resource IDs, parameters)?
- [ ] **Meaningful Messages**: Are error messages actionable for both developers and users?
- [ ] **Cleanup**: Are resources (files, sockets, database sessions) properly closed in `finally` or `defer` blocks?
- [ ] **No Silent Failures**: Are catch blocks either logging the error or re-throwing it?
- [ ] **Specific Catching**: Are you catching specific exception classes rather than generic `Exception` or `Error`?
- [ ] **Async Safety**: Are async errors/promises handled or propagated correctly?
- [ ] **Logging Strategy**: Are errors logged exactly once at the level where they are handled?
- [ ] **Type Safety**: Are custom error types used to allow callers to handle different error conditions?
- [ ] **Graceful Degradation**: Is there a fallback behavior for non-critical failures?
