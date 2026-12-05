import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors, fonts } from '../theme';
import { ROUTES } from '../constants/routes';
import TabNavigator from './TabNavigator';
import HabitFormScreen from '../screens/HabitFormScreen';
import FailurePromptScreen from '../screens/FailurePromptScreen';
import CompletionScreen from '../screens/CompletionScreen';

const Stack = createNativeStackNavigator();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.background,
    text: colors.text,
    border: colors.border,
  },
};

export default function RootNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{ headerTintColor: colors.primary, headerTitleStyle: { fontFamily: fonts.subheading } }}
      >
        <Stack.Screen name={ROUTES.TABS} component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen
          name={ROUTES.HABIT_FORM}
          component={HabitFormScreen}
          options={({ route }) => ({ title: route.params?.habit ? 'Edit habit' : 'Add habit' })}
        />
        <Stack.Screen
          name={ROUTES.FAILURE_PROMPT}
          component={FailurePromptScreen}
          options={{ title: 'Check in', presentation: 'modal' }}
        />
        <Stack.Screen name={ROUTES.COMPLETION} component={CompletionScreen} options={{ title: 'Completion card' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
