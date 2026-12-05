import { Text } from 'react-native';
import { colors, type } from '../theme';

export default function AppText({ variant = 'body', color = colors.text, style, ...props }) {
  return <Text style={[type[variant], { color }, style]} {...props} />;
}
