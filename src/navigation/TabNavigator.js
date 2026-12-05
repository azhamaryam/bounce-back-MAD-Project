import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../theme';
import { ROUTES } from '../constants/routes';
import HabitsScreen from '../screens/HabitsScreen';
import ChallengesScreen from '../screens/ChallengesScreen';
import ProgressScreen from '../screens/ProgressScreen';

const Tab = createBottomTabNavigator();

const ICONS = {
  [ROUTES.HABITS]: 'checkbox',
  [ROUTES.CHALLENGES]: 'flag',
  [ROUTES.PROGRESS]: 'stats-chart',
};

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.primary,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 12 },
        tabBarIcon: ({ color, size }) => <Ionicons name={ICONS[route.name]} color={color} size={size} />,
      })}
    >
      <Tab.Screen name={ROUTES.HABITS} component={HabitsScreen} />
      <Tab.Screen name={ROUTES.CHALLENGES} component={ChallengesScreen} />
      <Tab.Screen name={ROUTES.PROGRESS} component={ProgressScreen} />
    </Tab.Navigator>
  );
}
