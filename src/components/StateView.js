import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme';
import AppText from './AppText';
import Button from './Button';

// Wraps screen content and handles loading, failure and empty data.
export default function StateView({ loading, error, isEmpty, emptyMessage, onRetry, children }) {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <AppText color={colors.textMuted}>Loading...</AppText>
      </View>
    );
  }
  if (error) {
    return (
      <View style={styles.center}>
        <Ionicons name="alert-circle-outline" size={52} color={colors.danger} />
        <AppText style={styles.text}>Your data could not be read.</AppText>
        <Button title="Try again" onPress={onRetry} />
      </View>
    );
  }
  if (isEmpty) {
    return (
      <View style={styles.center}>
        <Ionicons name="leaf-outline" size={52} color={colors.accent} />
        <AppText style={styles.text}>{emptyMessage}</AppText>
      </View>
    );
  }
  // children is a function so it only runs once data exists
  return children();
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg, padding: spacing.xl },
  text: { textAlign: 'center' },
});
