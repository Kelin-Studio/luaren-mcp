# Other clients

Any client that speaks MCP over Streamable HTTP can use `https://luaren-mcp.kelin.studio/mcp`. The server is stateless and needs no sign-in.

## VS Code

`.vscode/mcp.json`:

```json
{
  "servers": {
    "luaren": {
      "type": "http",
      "url": "https://luaren-mcp.kelin.studio/mcp"
    }
  }
}
```

## Cline

Cline can read [llms-install.md](../llms-install.md) and set itself up. By hand, in `cline_mcp_settings.json`:

```json
{
  "mcpServers": {
    "luaren": {
      "url": "https://luaren-mcp.kelin.studio/mcp",
      "type": "streamableHttp"
    }
  }
}
```

## Gemini CLI

```bash
gemini extensions install https://github.com/Kelin-Studio/luaren-mcp --ref release
```

## Clients that only speak stdio

Use a bridge such as `mcp-remote`:

```json
{
  "mcpServers": {
    "luaren": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://luaren-mcp.kelin.studio/mcp"]
    }
  }
}
```

## Check it works

```bash
curl -s https://luaren-mcp.kelin.studio/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

The server card is at `https://luaren-mcp.kelin.studio/.well-known/mcp/server-card.json`.
