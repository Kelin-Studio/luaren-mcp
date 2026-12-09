# AGENTS.md

This repo is LuaRén Singapore's open agent package: the MCP server behind `https://luaren-mcp.kelin.studio/mcp`, plus the plugin manifests and skills that point agents at it. The same code runs as a stdio server (`npx luaren-mcp`) and as the hosted Vercel function.

## What is here

- `src/data/catalogue.ts`: the catalogue snapshot (shades, four products, shop rules, FAQ). The only file with LuaRén facts.
- `src/lib/`: pure functions, no I/O. `catalogue.ts` (search, product views, price display), `shade-finder.ts`, `args.ts`.
- `src/tools/`: the six MCP tools in `index.ts`, each a `ToolDef` (`name`, `title`, `description`, `inputSchema`, `annotations`, `run`).
- `src/server.ts`: JSON-RPC handler (initialize, ping, tools/list, tools/call) and the stdio loop.
- `src/cli.ts`: `luaren-mcp` (stdio server), `luaren-mcp list`, `luaren-mcp call <tool> '<json>'`, `--version`.
- `api/mcp.ts`: the Vercel Streamable HTTP handler (CORS, size limit, batch limit, per-IP rate limit). `vercel.json` rewrites `/mcp` to it.
- `public/.well-known/mcp/server-card.json`: the server card.
- `test/`: `node:test` tests.
- `skills/`: `luaren-shop-guide`, `luaren-shade-finder`.

No runtime dependencies. Dev dependencies are `typescript` and `@types/node` only.

## Install, run, test

```bash
npm install
npm test            # tsc, then node --test "dist/test/*.test.js"
node dist/src/cli.js list
node dist/src/cli.js call find_shade '{"colour":"coral","strength":"some_shine","where":"lips"}'
```

## Rules for contributors and agents

- Tools are read only. There is no checkout, cart or order tool, and none will be added here.
- Show a price only when the product option has `priceConfirmed: true`. Otherwise the output says "price to be confirmed". A test enforces this.
- Ingredients are shown as listed. Where a product has no published list, the tool says so. Never fill one in.
- No medical or treatment claims. LuaRén is cosmetics and sun care.
- No Shopee or marketplace links. The shop is https://luaren.club.
- Hosted tool descriptions in the README match `tools/list` on the hosted URL. Do not invent hosted tools.
- When the storefront changes, update `src/data/catalogue.ts` and `AS_OF`, and the tests in the same commit.
- No em or en dashes in any file.
- Licence is MIT. Anything copied from other open source needs a line in `THIRD_PARTY_NOTICES.md`.

## Hosted server

`https://luaren-mcp.kelin.studio/mcp` speaks Streamable HTTP, stateless, no sign-in, 60 requests a minute per IP. Server card: `https://luaren-mcp.kelin.studio/.well-known/mcp/server-card.json`. Registry name: `studio.kelin/luaren`.
