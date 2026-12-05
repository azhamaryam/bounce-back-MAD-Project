import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Screen from '../components/Screen';

export default function CompletionScreen({ route }) {
  const challenge = route.params?.challenge;

  // TODO (extra feature): capture the card with react-native-view-shot, share with expo-sharing
  const share = () => {};

  return (
    <Screen edges={['bottom']}>
      <View style={styles.card}>
        <View style={styles.medal}>
          <Ionicons name="trophy" size={52} color={colors.textOnColor} />
        </View>
        <AppText variant="title" color={colors.textOnColor} style={styles.center}>Challenge complete!</AppText>
        <AppText variant="number" color={colors.textOnColor}>{challenge?.length} days</AppText>
        <AppText variant="heading" color={colors.textOnColor} style={styles.center}>{challenge?.habitName}</AppText>
        <AppText variant="caption" color={colors.textOnColor}>Bounce Back</AppText>
      </View>
      <Button title="Share card" variant="accent" onPress={share} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primary, borderRadius: radius.lg, alignItems: 'center',
    gap: spacing.lg, padding: spacing.xxl,
  },
  medal: {
    width: 104, height: 104, borderRadius: radius.pill, backgroundColor: colors.accent,
    alignItems: 'center', justifyContent: 'center',
  },
  center: { textAlign: 'center' },
});
