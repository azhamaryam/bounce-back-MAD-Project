// Poppins for headings, Inter for body text. Change fonts here only.
export const fonts = {
  heading: 'Poppins_700Bold',
  subheading: 'Poppins_600SemiBold',
  body: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  bold: 'Inter_600SemiBold',
};

export const type = {
  title: { fontFamily: fonts.heading, fontSize: 26, lineHeight: 34 },
  heading: { fontFamily: fonts.subheading, fontSize: 18, lineHeight: 26 },
  body: { fontFamily: fonts.body, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: fonts.bold, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 17 },
  number: { fontFamily: fonts.heading, fontSize: 30, lineHeight: 38 },
};
