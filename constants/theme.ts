/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#5F5E5A', // Gris Texto
    background: '#F1EFE8', // Gris BG
    tint: '#1D9E75', // Verde
    icon: '#1D9E75',
    tabIconDefault: '#5F5E5A',
    tabIconSelected: '#1D9E75',
    primary: '#1D9E75',
    secondary: '#D85A30', // Naranja
    accent: '#EF9F27', // Amarillo
    dark: '#085041', // Verde Oscuro
    card: '#FFFFFF',
    border: '#E1F5EE',
  },
  dark: {
    text: '#E1F5EE',
    background: '#085041',
    tint: '#FFFFFF',
    icon: '#FFFFFF',
    tabIconDefault: '#9FE1CB',
    tabIconSelected: '#FFFFFF',
    primary: '#1D9E75',
    secondary: '#D85A30',
    accent: '#EF9F27',
    dark: '#085041',
    card: '#1D3D47',
    border: '#1D9E75',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
