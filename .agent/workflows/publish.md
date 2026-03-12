---
description: Stage, commit, and push changes to GitHub
---

Use this workflow when a task is completed and you want to save the work to GitHub.

// turbo-all
1. Verify which files are changed: `git status`
2. Add all relevant files to staging: `git add .`
3. Create a commit following the AGENTS.md format:
   ```bash
   git commit -m "feat(scope): short description" -m "- what changed" -m "- why it changed"
   ```
4. Push to the remote repository: `git push origin main` (or the current branch)
5. Confirm successful push with the user.
