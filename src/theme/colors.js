// The ONLY file that contains color values. Change the palette here.
const palette = {
  cream: '#F3EFE6',
  blue: '#003DA5',
  pink: '#F03C96',
  white: '#FFFFFF',
  ink: '#14213D',
  grey: '#6B7080',
  line: '#E2DCCD',
  blueSoft: '#E2E9F7',
  pinkSoft: '#FDE4F0',
  red: '#B3261E',
};

// Screens and components use these role names, never the palette directly.
export const colors = {
  background: palette.cream,
  surface: palette.white,
  primary: palette.blue,
  primarySoft: palette.blueSoft,
  accent: palette.pink,
  accentSoft: palette.pinkSoft,
  text: palette.ink,
  textMuted: palette.grey,
  textOnColor: palette.white,
  border: palette.line,
  danger: palette.red,
};
