import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import AppText from './AppText';
import Button from './Button';
import Card from './Card';
import Pill from './Pill';

export default function HabitCard({ habit, onPress, onToggle, onTiny }) {
  const { name, tinyVersion, streak, freezesLeft, doneToday } = habit;
  return (
    <Card>
      <View style={styles.row}>
        <Pressable style={styles.info} onPress={onPress}>
          <AppText variant="heading">{name}</AppText>
          <AppText variant="caption" color={colors.textMuted}>Tiny: {tinyVersion}</AppText>
        </Pressable>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: doneToday }}
          accessibilityLabel={`Log ${name} for today`}
          onPress={onToggle}
          style={[styles.check, doneToday && styles.checked]}
        >
          {doneToday ? <Ionicons name="checkmark" size={22} color={colors.textOnColor} /> : null}
        </Pressable>
      </View>
      <View style={styles.pills}>
        <Pill icon="flame" label={`${streak} day streak`} tone="accent" />
        <Pill icon="snow" label={`${freezesLeft} ${freezesLeft === 1 ? 'freeze' : 'freezes'} left`} />
      </View>
      {!doneToday ? <Button title="Tiny version" variant="outline" onPress={onTiny} /> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  info: { flex: 1 },
  check: {
    width: 40, height: 40, borderRadius: radius.md, borderWidth: 2,
    borderColor: colors.primary, alignItems: 'center', justifyContent: 'center',
  },
  checked: { backgroundColor: colors.primary },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
