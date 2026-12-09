# Add LuaRén to Cursor

## One click

Use the Add to Cursor button in the [README](../README.md).

## By hand

Open Cursor Settings, then MCP, then Add new MCP server, or edit `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "luaren": {
      "url": "https://luaren-mcp.kelin.studio/mcp"
    }
  }
}
```

To run the same tools locally over stdio:

```json
{
  "mcpServers": {
    "luaren-local": {
      "command": "npx",
      "args": ["-y", "luaren-mcp"]
    }
  }
}
```
