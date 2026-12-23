// Algeria White by Cleanly, brand tokens. One accent (lime) on one brand colour (forest); pastels only tint category surfaces.
export const c = {
  // brand
  forest: '#0E3B2E', // primary dark: hero surfaces, active states
  leaf: '#17864F', // primary action, success, progress
  lime: '#D4F26A', // highlight on forest: points, active icon
  // neutrals
  ink: '#14201B', // text
  stone: '#646D66', // secondary text
  pebble: '#A3AAA4', // disabled, inactive icons
  line: '#E8E4DA', // dividers, borders
  paper: '#F5F3EC', // app background
  card: '#FFFFFF',
  // category tints (soft) + their deep tone for icons/text on them
  sage: '#E3EEDC', sageDeep: '#336B41',
  mist: '#DCE9EE', mistDeep: '#2A6478',
  clay: '#F5E1D3', clayDeep: '#9C4F2C',
  sand: '#F3EBD3', sandDeep: '#7A5E0C',
  lilac: '#E9E4F2', lilacDeep: '#5E4E98',
  // feedback
  red: '#E5484D',
};

export const f = {
  display: 'PlusJakartaSans_800ExtraBold',
  bold: 'PlusJakartaSans_700Bold',
  semi: 'PlusJakartaSans_600SemiBold',
  body: 'PlusJakartaSans_500Medium',
};

export const shadow = { boxShadow: '0 1px 2px rgba(14,59,46,0.04), 0 8px 24px rgba(14,59,46,0.06)' } as const;
export const lift = { boxShadow: '0 12px 32px rgba(14,59,46,0.16)' } as const;
