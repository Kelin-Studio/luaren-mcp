# Add LuaRén to Codex

Add the hosted server:

```bash
codex mcp add luaren --url https://luaren-mcp.kelin.studio/mcp
```

Or put it in `~/.codex/config.toml`:

```toml
[mcp_servers.luaren]
url = "https://luaren-mcp.kelin.studio/mcp"
```

To run the same tools locally over stdio:

```toml
[mcp_servers.luaren-local]
command = "npx"
args = ["-y", "luaren-mcp"]
```

Agent skills for Codex and other skills-aware clients:

```bash
npx skills add Kelin-Studio/luaren-mcp
```
