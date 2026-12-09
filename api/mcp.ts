import { INFO } from '../src/info.js';
import { handleMessage } from '../src/server.js';
import { TOOLS } from '../src/tools/index.js';

/**
 * Hosted LuaRén MCP server: Streamable HTTP, stateless, JSON replies, no sign-in.
 * The tools are the same ones `npx luaren-mcp` runs locally. They only read the bundled catalogue.
 */

const CORS: Record<string, string> = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'POST, GET, OPTIONS',
  'access-control-allow-headers': 'content-type, authorization, mcp-protocol-version, mcp-session-id, accept',
  'access-control-max-age': '86400',
  'cache-control': 'no-store',
};

const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'content-type': 'application/json; charset=utf-8', ...extra } });

/** Best-effort limit per client per warm instance: 60 requests a minute. */
const hits = new Map<string, { n: number; reset: number }>();
function limited(ip: string): boolean {
  const now = Date.now();
  const row = hits.get(ip);
  if (!row || row.reset < now) {
    if (hits.size > 5000) hits.clear();
    hits.set(ip, { n: 1, reset: now + 60_000 });
    return false;
  }
  row.n += 1;
  return row.n > 60;
}

const rpcError = (code: number, message: string) => ({ jsonrpc: '2.0', id: null, error: { code, message } });

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

export function GET() {
  return json(
    { name: INFO.name, title: INFO.title, version: INFO.version, message: 'This is an MCP server. Send JSON-RPC with POST (Streamable HTTP).', docs: 'https://github.com/Kelin-Studio/luaren-mcp' },
    405,
    { allow: 'POST, OPTIONS' },
  );
}

export async function POST(request: Request) {
  const ip = (request.headers.get('x-forwarded-for') ?? 'unknown').split(',')[0]!.trim();
  if (limited(ip)) return json(rpcError(-32029, 'Rate limit: 60 requests a minute. Try again shortly.'), 429, { 'retry-after': '30' });

  const text = await request.text();
  if (text.length > 100_000) return json(rpcError(-32600, 'Request too large'), 413);
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return json(rpcError(-32700, 'Parse error'), 400);
  }

  if (Array.isArray(body)) {
    const replies = (await Promise.all(body.slice(0, 20).map((m) => handleMessage(m, TOOLS, INFO)))).filter(Boolean);
    return replies.length ? json(replies) : new Response(null, { status: 202, headers: CORS });
  }
  const reply = await handleMessage(body as Parameters<typeof handleMessage>[0], TOOLS, INFO);
  return reply ? json(reply) : new Response(null, { status: 202, headers: CORS });
}
