import { Image } from 'expo-image';
import { StyleSheet, Platform, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ExploreScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#E1F5EE', dark: '#085041' }}
      headerImage={
        <View style={styles.headerIconContainer}>
          <Ionicons
            size={180}
            color={colorScheme === 'light' ? '#1D9E75' : '#E1F5EE'}
            name="map"
            style={styles.headerImage}
          />
        </View>
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Explora tu Barrio</ThemedText>
      </ThemedView>
      
      <ThemedText style={{ marginBottom: 15 }}>
        Encuentra todo lo que necesitas a la vuelta de la esquina. BarrioConecta te ayuda a descubrir servicios y eventos locales.
      </ThemedText>

      <Collapsible title="Reportes del sector">
        <ThemedText>
          Consulta los reportes ciudadanos en tiempo real: baches, alumbrado, seguridad y más.
        </ThemedText>
      </Collapsible>

      <Collapsible title="Directorio de servicios">
        <ThemedText>
          Accede a una lista de profesionales recomendados por tus propios vecinos.
        </ThemedText>
      </Collapsible>

      <Collapsible title="Zonas de interés">
        <ThemedText>
          Ubica parques, centros comunitarios y puntos de encuentro vecinal en el mapa interactivo.
        </ThemedText>
      </Collapsible>

      <View style={{ marginTop: 20, padding: 15, backgroundColor: colors.border, borderRadius: 12 }}>
        <ThemedText type="defaultSemiBold" style={{ color: colors.dark, marginBottom: 5 }}>
          Próximamente: Mapa Interactivo
        </ThemedText>
        <ThemedText style={{ fontSize: 13 }}>
          Estamos trabajando para integrar un mapa completo con geolocalización de servicios.
        </ThemedText>
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerIconContainer: {
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerImage: {
    opacity: 0.8,
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
});
