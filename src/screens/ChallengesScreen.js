import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../theme';
import { CHALLENGE_LENGTHS } from '../constants/app';
import { ROUTES } from '../constants/routes';
import { getChallenges } from '../data/repository';
import useAsyncData from '../hooks/useAsyncData';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Card from '../components/Card';
import OptionChip from '../components/OptionChip';
import ProgressBar from '../components/ProgressBar';
import Screen from '../components/Screen';
import StateView from '../components/StateView';

export default function ChallengesScreen({ navigation }) {
  const { data: challenges, loading, error, reload } = useAsyncData(getChallenges);
  const [length, setLength] = useState(CHALLENGE_LENGTHS[0]);

  // TODO (challenge phase): choose a habit and create the challenge
  const startChallenge = () => {};

  return (
    <Screen title="Challenges" subtitle="Pick a length and keep showing up.">
      <StateView
        loading={loading}
        error={error}
        onRetry={reload}
        isEmpty={!challenges?.length}
        emptyMessage="No challenges yet. Add a habit to start one."
      >
        {() => (
          <View style={styles.list}>
            <Card>
              <AppText variant="heading">Start a new challenge</AppText>
              <View style={styles.row}>
                {CHALLENGE_LENGTHS.map((days) => (
                  <OptionChip
                    key={days}
                    label={`${days} days`}
                    selected={length === days}
                    onPress={() => setLength(days)}
                    style={styles.flex}
                  />
                ))}
              </View>
              <Button title={`Start ${length}-day challenge`} variant="accent" onPress={startChallenge} />
            </Card>
            {challenges.map((item) => (
              <Card key={item.id}>
                <AppText variant="heading">{item.habitName}</AppText>
                <AppText variant="number" color={colors.primary}>
                  Day {item.day}
                  <AppText color={colors.textMuted}> of {item.length}</AppText>
                </AppText>
                <ProgressBar
                  value={item.day}
                  max={item.length}
                  color={item.status === 'complete' ? colors.accent : colors.primary}
                />
                {item.status === 'complete' ? (
                  <Button
                    title="View completion card"
                    variant="outline"
                    onPress={() => navigation.navigate(ROUTES.COMPLETION, { challenge: item })}
                  />
                ) : null}
              </Card>
            ))}
          </View>
        )}
      </StateView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.md },
  row: { flexDirection: 'row', gap: spacing.sm },
  flex: { flex: 1 },
});
