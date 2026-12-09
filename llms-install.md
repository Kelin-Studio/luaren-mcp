# Install LuaRén (for AI agents such as Cline)

Add the hosted server. No API key is needed.

```json
{
  "mcpServers": {
    "luaren": {
      "type": "streamable-http",
      "url": "https://luaren-mcp.kelin.studio/mcp"
    }
  }
}
```

For Cline, put it in `cline_mcp_settings.json` with `"url"` and `"type": "streamableHttp"`.

To run the same tools locally over stdio (no network, a snapshot of the catalogue):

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

After install, call `search_products` with `{"query":"sunscreen"}` to check the server. It returns the Cica Sunscreen SPF50+ PA++++ at S$24.90.

Nothing here places an order. Use `get_buy_link` and let the person check out on https://luaren.club.
