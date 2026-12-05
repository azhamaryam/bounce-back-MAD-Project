import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../theme';
import { MISS_REASONS } from '../constants/app';
import { ROUTES } from '../constants/routes';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Card from '../components/Card';
import OptionChip from '../components/OptionChip';
import Screen from '../components/Screen';

export default function FailurePromptScreen({ navigation, route }) {
  const [selected, setSelected] = useState(null);
  const reason = MISS_REASONS.find((r) => r.id === selected);
  const name = route.params?.name ?? 'your habit';

  // TODO (failure analysis phase): save the reason, pass the real habit to the form
  const applySuggestion = () => navigation.replace(ROUTES.HABIT_FORM);

  return (
    <Screen title="What got in the way?" subtitle={`You missed ${name}. That is okay.`} edges={['bottom']}>
      <View style={styles.grid}>
        {MISS_REASONS.map((r) => (
          <OptionChip
            key={r.id}
            label={r.label}
            icon={r.icon}
            selected={selected === r.id}
            onPress={() => setSelected(r.id)}
            style={styles.option}
          />
        ))}
      </View>
      {reason ? (
        <Card style={styles.suggestion}>
          <AppText variant="heading" color={colors.primary}>Suggested change</AppText>
          <AppText>{reason.suggestion}</AppText>
          <Button title={reason.action} variant="accent" onPress={applySuggestion} />
        </Card>
      ) : null}
      <Button title="Not now" variant="outline" onPress={() => navigation.goBack()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  option: { width: '47%', flexGrow: 1, minHeight: 96 },
  suggestion: { backgroundColor: colors.accentSoft, borderColor: colors.accent },
});
