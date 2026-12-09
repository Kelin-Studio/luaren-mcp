#!/usr/bin/env node
import { ToolError } from './lib/args.js';
import { INFO, VERSION } from './info.js';
import { serveStdio } from './server.js';
import { TOOLS } from './tools/index.js';

const USAGE = `luaren-mcp ${VERSION}

  luaren-mcp                       run as an MCP server over stdio (works offline)
  luaren-mcp list                  list the tools
  luaren-mcp call <tool> '<json>'  run one tool and print the result

Example:
  luaren-mcp call find_shade '{"colour":"nude","strength":"hint","where":"both"}'`;

async function main(argv: string[]): Promise<number> {
  const [command, name, json] = argv;
  if (command === undefined) {
    serveStdio(TOOLS, INFO);
    return -1;
  }
  if (command === '--version' || command === '-v') {
    console.log(VERSION);
    return 0;
  }
  if (command === 'list') {
    for (const t of TOOLS) console.log(`${t.name}\t${t.title}`);
    return 0;
  }
  if (command === 'call' && name) {
    const tool = TOOLS.find((t) => t.name === name);
    if (!tool) {
      console.error(`Unknown tool: ${name}. Run "luaren-mcp list".`);
      return 2;
    }
    try {
      console.log(JSON.stringify(await tool.run(json ? (JSON.parse(json) as Record<string, unknown>) : {}), null, 2));
      return 0;
    } catch (e) {
      console.error(e instanceof ToolError || e instanceof SyntaxError ? e.message : (e as Error).message);
      return 1;
    }
  }
  console.error(USAGE);
  return command === '--help' || command === '-h' ? 0 : 2;
}

main(process.argv.slice(2)).then((code) => {
  if (code >= 0) process.exitCode = code;
});
