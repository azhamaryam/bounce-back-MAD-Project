import { StyleSheet, TextInput, View } from 'react-native';
import { colors, radius, spacing, type } from '../theme';
import AppText from './AppText';

export default function FormField({ label, hint, ...inputProps }) {
  return (
    <View style={styles.wrap}>
      <AppText variant="label">{label}</AppText>
      <TextInput
        style={styles.input}
        placeholderTextColor={colors.textMuted}
        accessibilityLabel={label}
        {...inputProps}
      />
      {hint ? <AppText variant="caption" color={colors.textMuted}>{hint}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  input: {
    fontFamily: type.body.fontFamily, fontSize: type.body.fontSize, color: colors.text,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    borderRadius: radius.md, paddingHorizontal: spacing.lg, minHeight: 52,
  },
});
