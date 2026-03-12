---
name: managing-local-ports
description: Enforces strict port assignments and resolves port conflicts during local development. Use when the user encounters "Cannot GET /", loading wrong project, or general port-related dev server errors.
---

# Managing Local Ports

## When to use this skill
- When starting a development server and the browser shows "Cannot GET /", but the server logs indicate it's running.
- When the wrong project loads in the browser (e.g., Circuit Center loads instead of Limitless Tech).
- When resolving port collisions or `EADDRINUSE` errors.
- When configuring a new project's dev server (`vite`, `next`, `react-scripts`, etc.).

## Core Principles
1. **Never rely on default ports** (`3000`, `5173`, `8080`) for active projects.
2. **Always enforce Strict Port checking**. Do not allow the dev server to silently fall back to an alternative port (e.g., `5174` instead of `5173`).

## Known Port Assignments
Maintain these strict port assignments across local workspaces:
- **Circuit Center**: `5173`
- **Limitless Tech**: `3001`
*(When adding a new project, assign it an unused port like `3002`, `3003`, etc.)*

## Workflow

### 1. Investigating Port Conflicts
If a port is acting suspiciously (e.g., serving the wrong app, or responding with `Cannot GET /`):

Determine what process owns the target port (e.g., 3001):
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess
```

Inspect the exact command line of the offending process to see what it is:
```powershell
Get-CimInstance Win32_Process -Filter "ProcessId=<PID>" | Select-Object -ExpandProperty CommandLine
```

If it's an old dev server or a background MCP server (like Google Maps Code Assist on port 3000), you must either kill it or change your current project's port.

### 2. Enforcing Strict Ports (Vite)

When configuring a Vite project, ALWAYS apply strict port settings to prevent silent fallbacks.

**Option A: via `package.json`**
```json
  "scripts": {
    "dev": "vite --port=3001 --strictPort --host=0.0.0.0"
  }
```

**Option B: via `vite.config.ts` (Preferred)**
```typescript
import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 3001,
    strictPort: true, // Fails if port 3001 is occupied
    host: true
  }
})
```

### 3. Verification
After applying the configuration, run the dev server (`npm run dev`) and visually verify the terminal logs explicitly state the expected port. If it fails due to `strictPort`, resolve the background process conflict before proceeding.
