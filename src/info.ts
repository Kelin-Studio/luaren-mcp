import type { ServerInfo } from './server.js';

export const VERSION = '1.0.0';

export const INFO: ServerInfo = {
  name: 'studio.kelin/luaren',
  title: 'LuaRén Singapore',
  version: VERSION,
  instructions:
    'LuaRén is a Seoul skincare and colour brand, sold in Singapore at luaren.club. Four products: Tinting Ombre Glow Lip & Cheek (eight shades), Cica Sunscreen SPF50+ PA++++, Quick Foaming Skin Pack Cleanser sachets and Pure Essence. Start with search_products or get_product. Use find_shade after asking the person three questions: colour, how much colour and where they will wear it. get_delivery_and_returns and get_faq answer shop questions, and get_buy_link gives the page to buy on. Show a price only as the tool gives it: where it says "price to be confirmed", say that. Make no medical or treatment claims. Nothing here orders or takes payment: the person checks out on the website.',
};
