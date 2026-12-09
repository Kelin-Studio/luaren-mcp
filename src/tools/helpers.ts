import { ToolError, str } from '../lib/args.js';
import type { Args } from '../lib/args.js';
import type { ToolAnnotations } from './types.js';

/** Every LuaRén tool only reads. Nothing here orders, pays or writes. */
export const READ: Omit<ToolAnnotations, 'title'> = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};

/** One of a fixed list of words. A wrong word returns the list so the agent can fix the call. */
export function pick<T extends string>(args: Args, key: string, allowed: readonly T[]): T | undefined {
  const v = str(args, key, { max: 40 })?.toLowerCase().replace(/[\s-]+/g, '_');
  if (v === undefined) return undefined;
  if (!(allowed as readonly string[]).includes(v)) throw new ToolError(`${key} must be one of: ${allowed.join(', ')}`);
  return v as T;
}
