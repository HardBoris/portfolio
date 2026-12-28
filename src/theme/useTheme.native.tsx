// React Native
import { useColorScheme } from 'react-native';
import { light, dark } from './colors';

export function useTheme() {
  return useColorScheme() === 'dark' ? dark : light;
}
