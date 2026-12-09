---
name: luaren-shade-finder
description: Pick a LuaRén Tinting Ombre Glow Lip & Cheek shade from three questions: the colour the person reaches for, how much colour they want, and where they will wear it. Use when someone asks which LuaRén lip or cheek shade to buy, or wants help choosing between the eight shades.
---

# LuaRén shade finder

Use this when a person needs help choosing a Lip & Cheek shade. It works with the hosted LuaRén MCP server (`https://luaren-mcp.kelin.studio/mcp`).

## Steps

1. **Ask three questions in one message.**
   - Colour they reach for most: barely, pink, red, coral, nude, plum, mauve or orange.
   - How much colour: a hint, some shine or full colour.
   - Where: lips, cheeks or both.
2. **Call `find_shade`** with `colour`, `strength` and `where` (`hint`, `some_shine` or `full`; `lips`, `cheeks` or `both`).
3. **Give the shade** by number and name, in one line why it fits, and the tip for how to wear it.
4. **Hand over.** Call `get_buy_link` with the product `tinting-ombre-glow-lip-cheek` and the shade code, and give the link.

## Rules

- The eight shades are 00 Diffusion, 01 Fleeting Tutu, 02 Stay Over, 03 Peach Core, 04 Quad Shot, 05 Curtain Call, 06 Fig Ombre and 07 Tangerine. Never invent another.
- State the price only as the tool gives it.
- No medical or treatment claims.
- Nothing here places an order or takes payment.
