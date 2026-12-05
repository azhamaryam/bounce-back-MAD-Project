import { Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';
import AppText from './AppText';

const VARIANTS = {
  primary: { bg: colors.primary, border: colors.primary, text: colors.textOnColor },
  accent: { bg: colors.accent, border: colors.accent, text: colors.textOnColor },
  outline: { bg: 'transparent', border: colors.primary, text: colors.primary },
  danger: { bg: 'transparent', border: colors.danger, text: colors.danger },
};

export default function Button({ title, onPress, variant = 'primary', style }) {
  const v = VARIANTS[variant];
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: v.bg, borderColor: v.border, opacity: pressed ? 0.75 : 1 },
        style,
      ]}
    >
      <AppText variant="label" color={v.text}>{title}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
});
