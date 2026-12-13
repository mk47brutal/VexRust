# VEXRUST desktop

The Windows-first desktop client uses Tauri 2, Rust, React, TypeScript, and Vite.

## Prerequisites

- Rust stable and Cargo
- Node.js LTS and npm
- Tauri 2 Windows prerequisites: Microsoft C++ Build Tools and WebView2 Runtime

See the official Tauri prerequisites guide before building on Windows:
https://v2.tauri.app/start/prerequisites/

## Run in development

From this directory:

```powershell
npm install
npm run tauri dev
```

The Tauri CLI is installed as a local development dependency. If npm's PowerShell shim is blocked by your execution policy, use `npm.cmd` instead.

## Build the frontend

```powershell
npm run build
```

The current interface is a visual shell only. Account, chat, voice, community, and presence features are not connected to backend services yet.
