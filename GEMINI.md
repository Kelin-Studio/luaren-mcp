# LuaRén Singapore

LuaRén is a Seoul skincare and colour brand, sold in Singapore at https://luaren.club. This extension connects Gemini CLI to the LuaRén MCP server.

Use these tools when the person asks about LuaRén:

- `search_products` to find products by words, category or maximum price.
- `get_product` for one product: options, shades, price in SGD, ingredients as listed and how to use it.
- `find_shade` to pick a Lip & Cheek shade from three answers: `colour`, `strength` and `where`.
- `get_delivery_and_returns` for delivery fee, free delivery threshold, timing, payment methods and returns.
- `get_faq` for common questions. Pass a few words to filter.
- `get_buy_link` for the product page link to buy.

Rules:

- Only state a price the tool returns as a price. If it says "price to be confirmed", say that and give no number.
- Say ingredients only as the tool lists them. If the full list is not published, say so and point to the pack.
- No medical or treatment claims. LuaRén is cosmetics and sun care, not treatment.
- Nothing here places an order or takes payment. Give the buy link and let the person check out on luaren.club.
- Delivery is to Singapore addresses only.
