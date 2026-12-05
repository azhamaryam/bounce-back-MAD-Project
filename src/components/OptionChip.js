import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import AppText from './AppText';

export default function OptionChip({ label, icon, selected, onPress, style }) {
  const fg = selected ? colors.textOnColor : colors.primary;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, selected && styles.selected, style]}
    >
      {icon ? <Ionicons name={icon} size={22} color={fg} /> : null}
      <AppText variant="label" color={fg}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignItems: 'center', justifyContent: 'center', gap: spacing.xs,
    minHeight: 48, padding: spacing.md, borderRadius: radius.md,
    borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface,
  },
  selected: { backgroundColor: colors.primary, borderColor: colors.primary },
});
