# OpenClaw Platform Health Check — 2026-04-29 09:38 BST

## Status
- OpenClaw gateway service: active/running (`openclaw-gateway.service`, v2026.4.26).
- Prometheus preview webserver: active/running (`prometheus-web.service`).
- No failed user systemd units observed.
- Host resources healthy: low load, ~6.5GiB memory available, root filesystem ~1% used, no swap use.
- Gateway endpoints respond locally: dashboard HTTP 200 in ~128ms; Prometheus PHP health endpoint in <1ms.

## Findings
1. Login issue after gateway restart is evidenced by gateway logs: repeated websocket `token_mismatch` immediately after restart. The log advises reopening the dashboard URL and pasting the current token in Control UI settings.
2. Gateway binds to non-loopback (`0.0.0.0:18789`) while configured as local mode with `gateway.bind = "lan"`; logs warn to ensure auth before exposing beyond localhost.
3. Bonjour/mDNS discovery is unstable in this WSL environment: hostname/name conflicts, stuck announcing/probing, then disabled after failed restarts. This likely contributes startup noise and some perceived sluggishness.
4. Startup model/pricing fetches timed out at 60s for OpenRouter and LiteLLM, and `models.list` took ~28s during post-restart startup. This is a likely cause of UI sluggishness shortly after restarts.
5. Gateway memory current ~783MiB, peak ~566MiB on first pre-restart process, CPU accumulated ~360s over ~25min. Not a system pressure issue, but the gateway is the dominant process.
6. Config health reports current `openclaw.json` as last-known-good; no current config corruption detected. Historical audit shows one invalid config observe on 2026-04-28 that was recovered.

## Recommended next changes
- Disable Bonjour/mDNS for this local WSL setup unless LAN discovery is required: set `discovery.mdns.mode = "off"` or add persistent service env `OPENCLAW_DISABLE_BONJOUR=1`.
- Consider changing `gateway.bind` from `lan` to loopback/localhost if Windows-local browser access is sufficient. This removes non-loopback exposure and warning.
- If token mismatch recurs after every restart, refresh the Control UI token from the dashboard URL/settings, or re-pair/clear stale Control UI credentials.
- Investigate whether model-pricing fetches can be disabled/cached or provider list reduced if startup sluggishness remains.
