---
name: luaren-shop-guide
description: Answer questions about LuaRén Singapore, a Seoul skincare and colour brand, using its MCP server: the four products, options and shades, prices in SGD, ingredients as listed, how to use each, delivery, returns and a link to buy. Use when someone asks about LuaRén, its lip tint, Cica Sunscreen, cleanser or Pure Essence, or where and how to buy in Singapore.
---

# LuaRén shop guide

Use this when a person asks about LuaRén or wants to buy it in Singapore. It works with the hosted LuaRén MCP server (`https://luaren-mcp.kelin.studio/mcp`).

## Steps

1. **Find the product.** Call `search_products` with the person's words, or with a category or maximum price. There are four products.
2. **Show the detail.** Call `get_product` for the one they pick: options, price in SGD, ingredients as listed and how to use it.
3. **Answer shop questions.** Call `get_delivery_and_returns` for delivery and returns. Call `get_faq` with a few words for anything else.
4. **Hand over.** Call `get_buy_link` and give the link. The person checks out on https://luaren.club.

For a Lip & Cheek shade, use the `luaren-shade-finder` skill.

## Rules

- State a price only as the tool gives it. If it says "price to be confirmed", say that and give no number.
- Give ingredients only as listed. If the full list is not published, say so and point to the pack.
- No medical or treatment claims. These are cosmetics and sun care.
- Delivery is to Singapore addresses only.
- Nothing here places an order or takes payment.
- Keep answers short: the product, the price, the next step.
