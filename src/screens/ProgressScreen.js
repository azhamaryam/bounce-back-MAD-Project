import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { MONTHLY_FREEZES } from '../constants/app';
import { getProgress } from '../data/repository';
import useAsyncData from '../hooks/useAsyncData';
import AppText from '../components/AppText';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import Screen from '../components/Screen';
import StateView from '../components/StateView';
import WeekRow from '../components/WeekRow';

function Stat({ value, label, background }) {
  return (
    <View style={[styles.stat, { backgroundColor: background }]}>
      <AppText variant="number" color={colors.textOnColor}>{value}</AppText>
      <AppText variant="caption" color={colors.textOnColor}>{label}</AppText>
    </View>
  );
}

export default function ProgressScreen() {
  const { data, loading, error, reload } = useAsyncData(getProgress);

  return (
    <Screen title="Progress" subtitle="See your streaks and what gets in the way.">
      <StateView
        loading={loading}
        error={error}
        onRetry={reload}
        isEmpty={!data}
        emptyMessage="No progress yet. Check in on a habit to see it here."
      >
        {() => {
          const topCount = Math.max(...data.missReasons.map((r) => r.count), 0);
          return (
            <View style={styles.list}>
              <View style={styles.row}>
                <Stat value={data.bestStreak} label="Best current streak" background={colors.primary} />
                {/* Total across habits; each habit has its own monthly allowance */}
                <Stat value={data.freezesUsed} label="Freezes used this month" background={colors.accent} />
              </View>
              <Card>
                <AppText variant="heading">Streaks, last 7 days</AppText>
                {data.streaks.map((s) => (
                  <View key={s.habitId} style={styles.item}>
                    <AppText variant="label">{s.name} · {s.streak} days</AppText>
                    <WeekRow week={s.week} />
                  </View>
                ))}
                <AppText variant="caption" color={colors.textMuted}>
                  Tick: done · Snowflake: freeze · Cross: missed. {MONTHLY_FREEZES} freezes per habit each month.
                </AppText>
              </Card>
              <Card>
                <AppText variant="heading">Why days were missed</AppText>
                {data.missReasons.map((r) => (
                  <View key={r.reason} style={styles.item}>
                    <AppText variant="label">{r.reason} · {r.count}</AppText>
                    <ProgressBar value={r.count} max={topCount} />
                  </View>
                ))}
              </Card>
            </View>
          );
        }}
      </StateView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.md },
  row: { flexDirection: 'row', gap: spacing.md },
  item: { gap: spacing.sm },
  stat: { flex: 1, borderRadius: radius.lg, padding: spacing.lg },
});
