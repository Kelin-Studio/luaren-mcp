# Add LuaRén to Claude

## Claude on the web and desktop

1. Open Settings, then Connectors.
2. Choose Add custom connector.
3. Name it `LuaRén` and paste `https://luaren-mcp.kelin.studio/mcp`.
4. Save. No sign-in is needed.

## Claude Code

```bash
claude mcp add --transport http luaren https://luaren-mcp.kelin.studio/mcp
```

Or use the plugin, which adds the server and the two skills:

```text
/plugin marketplace add Kelin-Studio/luaren-mcp#release
/plugin install luaren@luaren
```

## Run it locally

To run the same tools over stdio, with a snapshot of the catalogue and no network:

```bash
claude mcp add luaren-local -- npx -y luaren-mcp
```

Try: "Tell me about the Cica Sunscreen: price, ingredients and how to use it."
