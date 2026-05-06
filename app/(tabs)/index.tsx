import { Image } from 'expo-image';
import { StyleSheet, Platform, View, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View>
            <ThemedText type="logo" style={{ color: colors.dark }}>
              barrio<ThemedText type="logo" style={{ color: colors.secondary }}>conecta</ThemedText>
            </ThemedText>
            <View style={styles.locationContainer}>
              <Ionicons name="location-sharp" size={12} color={colors.primary} />
              <ThemedText style={styles.locationText}>Nuevo Amanecer</ThemedText>
            </View>
          </View>
          <View style={styles.avatar}>
            <ThemedText style={styles.avatarText}>JR</ThemedText>
          </View>
        </View>

        {/* Welcome Banner */}
        <View style={[styles.banner, { backgroundColor: colors.primary }]}>
          <ThemedText style={styles.bannerTitle}>¡Bienvenido, vecino!</ThemedText>
          <ThemedText style={styles.bannerSub}>3 novedades en tu barrio hoy</ThemedText>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <ThemedText type="eyebrow" style={styles.sectionLabel}>Actividad reciente</ThemedText>
          
          <View style={styles.cardList}>
            {/* Event Card */}
            <TouchableOpacity style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={[styles.cardIcon, { backgroundColor: '#FAECE7' }]}>
                <Ionicons name="calendar" size={18} color="#D85A30" />
              </View>
              <View style={styles.cardContent}>
                <ThemedText type="defaultSemiBold" style={styles.cardTitle}>Bazar comunitario</ThemedText>
                <ThemedText style={styles.cardSub}>Sáb 10 mayo · Parque central</ThemedText>
              </View>
            </TouchableOpacity>

            {/* Service Card */}
            <TouchableOpacity style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={[styles.cardIcon, { backgroundColor: '#E1F5EE' }]}>
                <Ionicons name="build" size={18} color="#1D9E75" />
              </View>
              <View style={styles.cardContent}>
                <ThemedText type="defaultSemiBold" style={styles.cardTitle}>Electricista disponible</ThemedText>
                <ThemedText style={styles.cardSub}>Carlos M. · ⭐ 4.8</ThemedText>
              </View>
            </TouchableOpacity>

            {/* Report Card */}
            <TouchableOpacity style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={[styles.cardIcon, { backgroundColor: '#FAEEDA' }]}>
                <Ionicons name="chatbubble-ellipses" size={18} color="#EF9F27" />
              </View>
              <View style={styles.cardContent}>
                <ThemedText type="defaultSemiBold" style={styles.cardTitle}>Nueva consulta vecinal</ThemedText>
                <ThemedText style={styles.cardSub}>Alumbrado Calle 45</ThemedText>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <ThemedText type="eyebrow" style={styles.sectionLabel}>Accesos rápidos</ThemedText>
          <View style={styles.grid}>
            <QuickActionIcon icon="megaphone" label="Reportar" color="#D85A30" bgColor="#FAECE7" />
            <QuickActionIcon icon="people" label="Vecinos" color="#1D9E75" bgColor="#E1F5EE" />
            <QuickActionIcon icon="briefcase" label="Servicios" color="#EF9F27" bgColor="#FAEEDA" />
            <QuickActionIcon icon="newspaper" label="Noticias" color="#085041" bgColor="#9FE1CB" />
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

function QuickActionIcon({ icon, label, color, bgColor }: { icon: any, label: string, color: string, bgColor: string }) {
  return (
    <TouchableOpacity style={styles.gridItem}>
      <View style={[styles.gridIcon, { backgroundColor: bgColor }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <ThemedText style={styles.gridLabel}>{label}</ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  locationText: {
    fontSize: 12,
    marginLeft: 4,
    opacity: 0.7,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#D85A30',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 14,
  },
  banner: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 16,
    marginBottom: 25,
  },
  bannerTitle: {
    color: '#FFF',
    fontSize: 18,
    fontFamily: 'Fraunces_700Bold',
    marginBottom: 4,
  },
  bannerSub: {
    color: '#FFF',
    fontSize: 13,
    opacity: 0.9,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionLabel: {
    marginBottom: 12,
  },
  cardList: {
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    marginBottom: 2,
  },
  cardSub: {
    fontSize: 12,
    opacity: 0.6,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  gridItem: {
    width: '22%',
    alignItems: 'center',
  },
  gridIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  gridLabel: {
    fontSize: 11,
    textAlign: 'center',
  },
});
