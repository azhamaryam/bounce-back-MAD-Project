import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '../theme';
import AppText from './AppText';

export default function Screen({ title, subtitle, children, floating, edges = ['top'] }) {
  return (
    <SafeAreaView style={styles.safe} edges={edges}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {title ? (
          <View>
            <AppText variant="title" color={colors.primary}>{title}</AppText>
            {subtitle ? <AppText color={colors.textMuted}>{subtitle}</AppText> : null}
          </View>
        ) : null}
        {children}
      </ScrollView>
      {floating}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, padding: spacing.lg, gap: spacing.lg, paddingBottom: 96 },
});
