# VEXRUST migration plan: Dissent upstream

Status: migration branch initialized; source import not yet performed.

## Decision

VEXRUST adopts [Dissent](https://github.com/Kaakati/dissent) as its upstream application foundation and keeps Dissent's decentralized peer-to-peer architecture. The existing VEXRUST scaffold is not to be extended into a competing messaging stack.

## Protected branch policy

- All migration work happens on `migration/dissent-upstream` or subsequent migration branches.
- Never push migration commits directly to `main`.
- Review the complete diff and run required checks before opening a pull request to `main`.
- Do not merge the migration PR automatically.

## Upstream baseline

- Upstream: https://github.com/Kaakati/dissent
- Upstream default branch observed during audit: `main`
- Audited upstream HEAD: `5984007ff201b0852068288808aa85f4fb8e2e4f`
- Desktop UI: `apps/desktop/ui-next`
- Desktop shell: Tauri 2 under `apps/desktop/src-tauri`
- Frontend: React + TypeScript + Vite
- Frontend Node requirement observed: Node.js >=24

Before importing, re-fetch upstream HEAD and confirm it has not changed. Record the exact imported commit in the migration PR.

## Migration sequence

1. Import the complete upstream repository and its Git history into this repository on this branch. Preserve upstream attribution, copyright notices, license files, and third-party notices.
2. Keep the upstream workspace and application directory structure intact initially. Do not combine the existing VEXRUST Cargo workspace with Dissent's workspace.
3. Establish a clean upstream baseline: build, typecheck, lint and run the upstream tests before branding changes.
4. Rebrand in a separate, reviewable commit: product name, Tauri identifier, window metadata, icons, assets, deep-link scheme, updater endpoint/signing configuration, website/support links and installer metadata.
5. Keep identity, encryption, event history, networking, discovery, relays, media, voice/video, file transfer and update mechanisms intact unless a specific incompatibility is proven.
6. Add VEXRUST features as isolated modules/adapters. Do not fork or replace the communication protocol to add optional integrations.
7. Remove or archive the old VEXRUST scaffold only after the imported upstream baseline builds and its retained history/attribution is documented.
8. Add Windows CI and release packaging only after the application builds reliably under its new identity.

## Architecture constraints

- Decentralized peer-to-peer architecture is the chosen product direction.
- Do not introduce a parallel Axum/PostgreSQL messaging backend.
- Optional centralized services may support discovery, community listings or integrations, but must not silently become the source of truth for peer-to-peer messages.
- Preserve end-to-end encryption and identity boundaries.
- Treat Dissent's security posture accurately; do not claim an independent security audit has occurred.

## Acceptance criteria

- The imported source is traceable to the recorded Dissent commit.
- Upstream license and attribution files are present and unmodified unless a documented legal review requires an addition.
- The unbranded upstream baseline builds and tests before rebranding.
- VEXRUST branding does not break deep links, updates, installer identity, networking or media.
- CI passes on the migration branch.
- A pull request targets `main`; no direct changes to `main`.
