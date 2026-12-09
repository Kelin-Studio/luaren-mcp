import { shades, type Shade } from '../data/catalogue.js';

/**
 * The three-question shade finder from the LuaRén Singapore shop: which colours you reach for, how much colour,
 * and where you will wear it. The colour answer picks the shade, the other two give application tips.
 * The shop's first version matched on shade names alone. This one matches on the official shade descriptions
 * (the "look" of each shade), so 05 Curtain Call is plum and 02 Stay Over is the deep red.
 */
export const COLOURS = {
  barely: { label: 'Barely there', code: '00' },
  pink: { label: 'Bright berry pink', code: '01' },
  red: { label: 'Deep rose red', code: '02' },
  coral: { label: 'Coral or peach pink', code: '03' },
  nude: { label: 'Rosy nude', code: '04' },
  plum: { label: 'Plum or berry', code: '05' },
  mauve: { label: 'Dusty mauve', code: '06' },
  orange: { label: 'Orange or tangerine', code: '07' },
} as const;
export type Colour = keyof typeof COLOURS;

export const STRENGTHS = {
  hint: { label: 'A hint of colour', tip: 'One layer gives a sheer wash. Good for the office.' },
  some_shine: { label: 'Some shine', tip: 'Two layers add gloss. Tap on the second once the first has set.' },
  full: { label: 'Full colour', tip: 'Build three layers for full colour, letting each one set first.' },
} as const;
export type Strength = keyof typeof STRENGTHS;

export const PLACES = {
  lips: { label: 'Lips', tip: 'Start at the centre of the lips and blot with a fingertip to blend outwards.' },
  cheeks: { label: 'Cheeks', tip: 'Dot on the apples of the cheeks and blend upwards with a fingertip.' },
  both: { label: 'Both', tip: 'Lips first, then dab what is left on the applicator onto the cheeks for a matching flush.' },
} as const;
export type Place = keyof typeof PLACES;

export function shadeFor(colour: Colour): Shade {
  const code = COLOURS[colour].code;
  return shades.find((s) => s.code === code) as Shade;
}
