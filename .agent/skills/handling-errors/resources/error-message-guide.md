# Error Message Content Guide

## For Developers
- **What happened**: "Failed to connect to Database 'X'."
- **Why it happened**: "Connection timed out after 5000ms."
- **Context**: `{ "db_host": "db.prod.local", "port": 5432 }`
- **Stack Trace**: Ensure the original stack trace is preserved/logged.

## For Users
- **Be Polite**: "We're sorry, but something went wrong while saving your work."
- **Be Actionable**: "Please check your internet connection and try again."
- **Avoid Jargon**: Use "Unable to connect" instead of "TCP socket timeout."
- **Provide a Reference**: "If the problem persists, contact support with code: RECON-1234."

## Patterns to Avoid
- "An error occurred." (Too vague)
- "Invalid input." (Which field? Why is it invalid?)
- "Internal Server Error." (Does not help the user or developer)
- "NullPointerException." (Reveals implementation details, likely a bug)
