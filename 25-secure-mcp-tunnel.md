# Secure MCP Tunnel — direct access from Nitin's ChatGPT to Hetzner

*5 December 2026 · User-selected addition to runtime architecture; installation plan, not a deployed integration.*

## User decision and reference

The user wants an OpenAI Secure MCP Tunnel for Nitin's ordinary ChatGPT account so it can directly invoke VPS-hosted harnesses. The user supplied a report from their own agent describing an existing Mac installation: an official Docker tunnel-client, restricted tunnel runtime credential, private authenticated Streamable HTTP Node.js MCP server, persistent process supervision, six CLI/job tools, and successful reported ChatGPT system-info and CLI version checks.

The report is a reference implementation, not a live test on Nitin's VPS. Private account identifiers, personal session URLs, credential identifiers, local personal paths and the full raw report are intentionally omitted from this public repository.

## 1. Architecture

```mermaid
flowchart TD
    N["Nitin — Ordinary ChatGPT.com"] --> P["RoboThink Local CLI — private MCP plugin"]
    P <--> T["OpenAI Secure MCP Tunnel"]
    subgraph V["Existing Hetzner VPS — Linux"]
        C["Official tunnel-client — outbound HTTPS"]
        C <--> S["Private authenticated local CLI MCP server"]
        S --> A["Antigravity / agy — Neon"]
        S --> B["Claude Code — Opus / Fable"]
        S --> D["Codex — Astra"]
        S --> H["Hermes — independent service"]
        S --> X["Approved supporting tools"]
    end
    T <--> C
    N <--> W["ClickUp — common workboard"]
    A <--> W
    B <--> W
    D <--> W
    H <--> W
    M["Muse — managed cloud"] <-.-> W
```

No new control server, shared database or custom Room Gateway. The MCP server is a thin local execution interface. ClickUp retains the workboard and authoritative work status; the tunnel does not host work or replace the coordinator. ChatGPT Work remains excluded. Instinct remains deferred.

OpenAI documents VM/systemd deployment and outbound-only tunnel connectivity. The runtime client reaches a private MCP server from inside its trust boundary, polls OpenAI over HTTPS, and forwards requests and responses. No public inbound MCP port is required.

## 2. Six tools to retain from the reference

| Tool | Purpose |
|---|---|
| system_info | Discover authorised host and installed tools, versions |
| run_command | Short, authorised execution |
| start_job | Start a longer execution and return a job ID |
| job_status | Retrieve bounded status and output for a job |
| list_jobs | List authorised executions |
| cancel_job | Request cancellation of an authorised job |

Use the same small interface initially. Review the actual implementation before copying; it has not been supplied in this turn. Do not assume the reference's reported read/write capabilities establish every safety property. Use per-job output caps, deadlines, process-group lifecycle controls, job ownership and local durable job records where necessary. Long jobs return an ID; polling does not keep a single tunnel call open. Verify current tool-call timeouts rather than relying on the reported 120-second limit for a different installation.

## 3. Harness access

| Harness | Candidate invocation |
|---|---|
| Antigravity | agy CLI; verify model and permitted permissions |
| Claude Code | claude CLI, non-interactive or SDK |
| Codex | codex CLI / App Server |
| Hermes | Supported CLI or authenticated local API |
| ChatGPT.com other ordinary sessions | Selected Antigravity browser dispatch; separately validate permitted operation and account/session behavior |
| Muse | Own connectors and native triggers; tunnel does not make its managed runtime local |
| Instinct | Deferred |

The direct path is from ChatGPT to authorised local process execution, not necessarily to an already open conversation in another harness. For continuation, store the actual harness's documented session/thread ID when supported. Avoid conflating agy CLI with graphical browser control. Verify model identifiers with the installed version and target account.

## 4. Interactive access and ordinary coordination

Nitin can commission an analysis, request a second harness's review, and retrieve the accepted findings. Register work in ClickUp before starting a business execution. The ordinary coordinator and interactive ChatGPT both respect the same claim/attempt convention; a manually dispatched task must not also be dispatched by Neon. Start with one authorised dispatcher at a time for shared work. A task ID and model prompt do not constitute spend/publish authority. Keep draft-only and read-only tests first.

The direct tunnel is optional access to the same environment, not a mandatory transport between harnesses. If it fails, ordinary ClickUp-centred work can continue when its existing clients remain available.

## 5. Translate Mac reference to Hetzner

| Reference Mac component | Hetzner candidate |
|---|---|
| Native Node.js MCP server / LaunchAgent | Reviewed Node.js server under a dedicated non-root Linux account; systemd |
| Official Docker tunnel-client | Official Linux binary under systemd or verified architecture-compatible Docker image with restart policy |
| Local private Streamable HTTP MCP endpoint | Loopback / isolated private container network with authenticated access |
| Local runtime key file | Protected service credential file, least privilege, independent secret |
| Local admin UI | Loopback only; authorised SSH forwarding if needed |
| GoQuest Local CLI plugin | Separate private RoboThink Local CLI plugin in Nitin's own account/workspace |

Prefer the official Linux binary plus systemd if it simplifies same-host loopback reachability. If Docker is selected, explicitly verify container-to-host networking: localhost inside a container is normally not host localhost. Never expose MCP/admin ports publicly merely to solve this. Check official releases and image digests for the actual VPS architecture; do not blindly pin the Mac report's v0.0.22.

## 6. Installation sequence

1. Inspect existing VPS read-only: OS, architecture, CPU/RAM/disk, existing services, installed tool versions and access boundary. Do not disrupt production.
2. Create a dedicated RoboThink execution identity and restricted workspace. Review the six-tool server; strip credentials from child environments and restrict executable paths, working directories, tool operations and output. Prefer allowlisted executable plus structured argv over arbitrary shell strings; sandbox where practical. Do not run as root or grant sudo/docker socket access. A tunnel authenticates transport; it does not secure arbitrary command execution.
3. Create a separate tunnel in Nitin's intended Platform organisation. The authorised admin needs Tunnels Read + Manage for creation. Associate the target ChatGPT workspace; runtime requires Tunnels Read + Use. Use a separate narrowly scoped runtime credential, protected at rest and revocable. Do not reuse GoQuest's tunnel, API key or plugin. Verify Nitin's access and custom plugin permissions.
4. Install the official tunnel-client on Hetzner, use the installed version's quickstart and configure a reachable private MCP server, authentication and local admin listener. Run doctor and confirm healthy/ready. Enable process supervision and restart recovery.
5. In Nitin's ChatGPT web Plugins, add a custom MCP server, choose Tunnel, select the new associated tunnel, configure authentication and create a private plugin. Start with Always ask or read-only where available, reviewing write permissions. Use authorised tool-level checks even if plugin approval is relaxed later.
6. Run acceptance tests and save sanitised evidence: system_info; harmless host/version check; separate benign short prompt to each local harness; long-job status/output and cancellation; disallowed command/path rejection; credential non-disclosure; tunnel reconnect and service restart; exact work card and execution ID readback in ClickUp. Test model availability separately. No external spend or publishing.
7. Only after this succeeds, allow Nitin to commission real work from ChatGPT within explicit business permissions.

## 7. Status and blockers

The user reports their existing Mac tunnel worked. Official OpenAI documentation establishes the transport and VM deployment approach. The actual Hetzner configuration, Nitin's access to the target Platform organisation and ChatGPT workspace, local server source, model credentials and harness availability are not established here. No live install or credential issuance was performed, no host accessed or modified, no plugin created. No private reference identifiers were copied to this public record.

## Sources

- [Secure MCP Tunnel](https://developers.openai.com/api/docs/guides/secure-mcp-tunnels)
- [Official tunnel-client repository and deployment documentation](https://github.com/openai/tunnel-client)
- [Official releases](https://github.com/openai/tunnel-client/releases)
- [Add custom MCP server](https://developers.openai.com/api/docs/guides/custom-mcp-server)
- [Antigravity headless CLI](https://antigravity.google/docs/cli/headless/)

[Previous chapter](24-hetzner-runtime.md) · [Reading guide](README.md)
