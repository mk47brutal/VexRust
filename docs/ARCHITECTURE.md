# VEXRUST architecture

## Direction

VEXRUST is a Rust-first, desktop-first gaming communication platform. Windows is the initial target. The design should allow additional desktop platforms and a web companion later without coupling product rules to one UI.

## Planned system boundaries

- **Desktop shell:** Tauri 2, with Rust commands for privileged local operations.
- **Desktop UI:** React + TypeScript, communicating with the shell through typed commands and events.
- **Domain/core:** Rust types and application rules shared by services.
- **API service:** Rust HTTP/WebSocket service for identity, communities, messaging, presence, and coordination.
- **Realtime media:** evaluate WebRTC-compatible SFU infrastructure separately; do not implement a media server from scratch in the first milestone.
- **Persistence:** PostgreSQL for durable application data; object storage for user-uploaded media.
- **Integrations:** isolated adapters for OBS WebSocket and supported game-presence sources.

## Current implementation

The repository currently contains a Cargo workspace with:

- `vexrust-core`: shared identifiers and health response type.
- `vexrust-server`: minimal Axum HTTP service exposing `GET /health`.

This is a scaffold only. There is no authentication, database, chat, voice, or desktop client yet.

## Engineering rules

1. Keep domain logic out of HTTP handlers and UI components.
2. Validate all untrusted input at service boundaries.
3. Never expose privileged desktop commands directly to remote content.
4. Use explicit authorization for OBS and other local integrations.
5. Keep secrets out of source control and logs.
6. Add migrations, tests, and operational documentation with each persistent feature.
7. Audit dependency and upstream licences before adopting code or assets.
