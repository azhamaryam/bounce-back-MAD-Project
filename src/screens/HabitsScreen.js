import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import { ROUTES } from '../constants/routes';
import { getHabits, getMissedHabit } from '../data/repository';
import useAsyncData from '../hooks/useAsyncData';
import AppText from '../components/AppText';
import HabitCard from '../components/HabitCard';
import Screen from '../components/Screen';
import StateView from '../components/StateView';

export default function HabitsScreen({ navigation }) {
  const { data: habits, loading, error, reload } = useAsyncData(getHabits);
  const { data: missed } = useAsyncData(getMissedHabit);

  // TODO (database phase): save check-ins
  const toggleToday = (id) => {};
  const logTiny = (id) => {};

  const addButton = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Add habit"
      style={styles.fab}
      onPress={() => navigation.navigate(ROUTES.HABIT_FORM)}
    >
      <Ionicons name="add" size={32} color={colors.textOnColor} />
    </Pressable>
  );

  return (
    <Screen title="Bounce Back" subtitle="One bad day does not end your streak." floating={addButton}>
      <StateView
        loading={loading}
        error={error}
        onRetry={reload}
        isEmpty={!habits?.length}
        emptyMessage="No habits yet. Tap + to add your first one."
      >
        {() => (
          <View style={styles.list}>
            {missed ? (
              <Pressable
                style={styles.banner}
                onPress={() => navigation.navigate(ROUTES.FAILURE_PROMPT, { habitId: missed.habitId, name: missed.name })}
              >
                <View style={styles.bannerText}>
                  <AppText variant="label" color={colors.textOnColor}>
                    You missed {missed.name} for {missed.daysMissed} days
                  </AppText>
                  <AppText variant="caption" color={colors.textOnColor}>Tap to tell us what got in the way</AppText>
                </View>
                <Ionicons name="chevron-forward" size={22} color={colors.textOnColor} />
              </Pressable>
            ) : null}
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onPress={() => navigation.navigate(ROUTES.HABIT_FORM, { habit })}
                onToggle={() => toggleToday(habit.id)}
                onTiny={() => logTiny(habit.id)}
              />
            ))}
          </View>
        )}
      </StateView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.md },
  banner: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    backgroundColor: colors.primary, borderRadius: radius.lg, padding: spacing.lg,
  },
  bannerText: { flex: 1 },
  fab: {
    position: 'absolute', right: spacing.xl, bottom: spacing.xl,
    width: 60, height: 60, borderRadius: radius.pill, backgroundColor: colors.accent,
    alignItems: 'center', justifyContent: 'center', elevation: 4,
  },
});
