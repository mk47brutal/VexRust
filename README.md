# VEXRUST

**Game together. Stay connected.**

VEXRUST is a Rust-first gaming communication platform. The initial target is Windows desktop, with a self-hostable service and a modular architecture for communities, messaging, voice, gaming presence, parties, and creator integrations.

> Status: early development. This repository is the original VEXRUST project scaffold, not a production-ready chat service.

## Project principles

- Rust-first application and service foundations.
- Desktop-first experience, targeting Windows initially.
- Independent product identity, UI, infrastructure, and deployment.
- Modular features with clear boundaries.
- Security, privacy, accessibility, and performance as design requirements.
- No copied Discord branding or proprietary assets.

## Current workspace

- `crates/vexrust-core`: shared domain primitives and identifiers.
- `crates/vexrust-server`: initial HTTP service and health endpoint.

## Requirements

- Rust stable toolchain (see `rust-toolchain.toml`).
- Cargo.

## Run the service

```powershell
cargo run -p vexrust-server
```

The server listens on `127.0.0.1:8080` by default.

Check health:

```powershell
Invoke-RestMethod http://127.0.0.1:8080/health
```

Configure the bind address with `VEXRUST_BIND`, for example `0.0.0.0:8080`.

## Development

```powershell
cargo fmt --all -- --check
cargo check --workspace
cargo test --workspace
```

## Roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md) and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Licensing

No project-wide licence has been selected yet. Third-party dependencies retain their respective licences. A licence decision will be made before the first public distributable.
