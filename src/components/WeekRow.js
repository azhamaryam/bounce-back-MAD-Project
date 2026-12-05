import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';

const DAY_STYLES = {
  done: { bg: colors.primary, fg: colors.textOnColor, icon: 'checkmark' },
  freeze: { bg: colors.primarySoft, fg: colors.primary, icon: 'snow' },
  missed: { bg: colors.accentSoft, fg: colors.accent, icon: 'close' },
  today: { bg: colors.surface, fg: colors.primary, icon: 'ellipse-outline' },
};

export default function WeekRow({ week }) {
  return (
    <View style={styles.row}>
      {week.map((status, index) => {
        const day = DAY_STYLES[status];
        return (
          <View key={index} accessibilityLabel={status} style={[styles.day, { backgroundColor: day.bg }]}>
            <Ionicons name={day.icon} size={16} color={day.fg} />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  day: {
    width: 34, height: 34, borderRadius: radius.sm, borderWidth: 1,
    borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
});
