# VEXRUST relay and seeder hosting: free-tier assessment

Updated 2026-12-14. This document distinguishes a free relay service from a free virtual machine that you operate yourself. Neither option provides a production uptime guarantee.

## What VEXRUST actually needs

The current Dissent-derived network already uses public Iroh relays by default. A custom relay is optional and is mainly useful when you want your own relay endpoint, control its region, or reduce dependence on shared public infrastructure.

The repository's relay implementation documents these inbound ports:

| Port | Protocol | Purpose |
|---|---|---|
| 443 | TCP | TLS relay traffic |
| 3340 | TCP | HTTP captive-portal probe; optional |
| 7842 | UDP | QUIC address discovery (QAD); recommended for better direct-connect discovery |

The seeder is different: it needs outbound network access and stores encrypted server history. It does not require an inbound service port to operate through relays. It binds a random UDP port for direct connections; blocking inbound UDP still allows peers to reach it through relays, but can reduce direct-connect opportunities.

See [relay operations](../../apps/relay/README.md), [seeder operations](../../apps/seeder/README.md), and [service deployment](../../packaging/README.md) for the source-of-truth requirements.

## Option A — use the public Iroh relay network

**Cost: $0. Setup: none.**

Iroh's maintainers provide shared public relays free of charge. The service is rate-limited and has no uptime guarantee. VEXRUST's inherited configuration already uses public relays by default, so this is the best first option for development and two-PC testing. It avoids making every user depend on a single volunteer VPS.

This is not a promise of production-grade availability. Keep relay selection configurable and retain direct peer connections.

## Option B — Oracle Cloud Infrastructure Always Free VM

**Cost: potentially $0 ongoing, subject to Oracle's Always Free limits and account availability.**

Oracle documents Always Free compute resources, including up to 1,500 Ampere A1 OCPU-hours and 9,000 GB-hours per month, equivalent to 2 OCPUs and 12 GB of memory within the stated limits. These resources are available in the tenancy's home region. Oracle also warns that capacity shortages can prevent provisioning; an out-of-capacity error may require waiting or trying another availability domain.

A small Linux VM within the Always Free allowance is the most practical candidate for running both the VEXRUST relay and a seeder. Keep the relay and seeder as separate services with separate state directories and restricted permissions. Configure the provider network rules and the Linux firewall to match the port table above.

Important caveats:
- Always Free eligibility and capacity are controlled by Oracle; do not treat a VM as guaranteed.
- Keep usage within the published Always Free allowance. Do not add paid resources or upgrade the account without reviewing billing.
- Back up the seeder data directory and its passphrase securely. Losing either can make its stored identity unusable.
- Monitor CPU, memory, disk, bandwidth and service restarts before inviting users to depend on it.

## Option C — Render free web service

**Not recommended for a persistent relay or seeder.**

Render's free web services spin down after 15 minutes without inbound traffic, can restart, and have ephemeral local filesystems. That conflicts with an always-on relay and a seeder that must retain state. A generic free web-service offer should not be mistaken for a persistent UDP-capable VPS.

## Recommended rollout

1. Keep public Iroh relays enabled as the default fallback.
2. Validate two-PC messaging, voice, video and invites on two independent networks before deploying a custom relay.
3. If a dedicated endpoint is needed, trial one Oracle Always Free Linux VM in the home region, subject to capacity and the account's free limits.
4. Run only the relay first. Confirm TLS, 443/TCP, optional 3340/TCP and 7842/UDP reachability.
5. Add a seeder only after measuring storage growth and verifying the backup/restore procedure.
6. Never make a single free VM the only way users can connect. Preserve direct connections and public-relay fallback.

## References

- [Iroh hosting and public relay terms](https://www.iroh.computer/services/hosting)
- [Oracle Always Free resources](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)
- [Oracle Free Tier overview](https://www.oracle.com/cloud/free/)
- [Render free-service limitations](https://render.com/docs/free)
