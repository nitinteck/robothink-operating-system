# Good Example — Craft 17 Hardened Service Delivery

- Built `services/robothink-cli-mcp/` on loopback `127.0.0.1:13011` with `0600` Bearer auth, `shell=False` allowlists, systemd isolation, and `6/6` live protocol/auth tests (`401`/`403` verified) without disturbing any existing VPS service.
- Verified `robothink.co.uk` camp route renders cleanly at `360px` and documented that the embedded booking iframe requires payment-ledger reconciliation (`Craft 20`) instead of trusting pixel purchase counts.
