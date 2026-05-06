import { StyleSheet, Text, type TextProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link' | 'logo' | 'eyebrow' | 'italic';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <Text
      style={[
        { color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        type === 'logo' ? styles.logo : undefined,
        type === 'eyebrow' ? styles.eyebrow : undefined,
        type === 'italic' ? styles.italic : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'DMSans_400Regular',
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'DMSans_500Medium',
  },
  title: {
    fontSize: 32,
    lineHeight: 36,
    fontFamily: 'Fraunces_700Bold',
  },
  subtitle: {
    fontSize: 20,
    fontFamily: 'Fraunces_700Bold',
  },
  link: {
    lineHeight: 30,
    fontSize: 16,
    color: '#1D9E75',
    fontFamily: 'DMSans_400Regular',
  },
  logo: {
    fontFamily: 'Fraunces_700Bold',
    fontSize: 22,
    letterSpacing: -0.5,
  },
  eyebrow: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  italic: {
    fontFamily: 'Fraunces_400Regular_Italic',
  },
});
