import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  // A reusable, beautiful card component
  const ActionCard = ({ title, subtitle, icon, color, onPress }) => (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
        <Ionicons name={icon} size={32} color={color} />
      </View>
      <View style={styles.cardTextContainer}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
      </View>
      <Ionicons name="arrow-forward-circle" size={28} color="#e2e8f0" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Modern Header Profile Area */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello Manager!</Text>
            <Text style={styles.brand}>System Overview</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
        </View>

        {/* Quick Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Active Staff</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>Items in Use</Text>
          </View>
        </View>

        {/* Action Cards */}
        <View style={styles.actionSection}>
          <Text style={styles.sectionTitle}>Operations</Text>
          
          <ActionCard 
            title="Register New Worker" 
            subtitle="Onboard staff and upload IDs" 
            icon="id-card" 
            color="#2563eb" 
            onPress={() => navigation.navigate('Register')} 
          />
          
          <ActionCard 
            title="Manager Dashboard" 
            subtitle="Manage inventory & tracking" 
            icon="shield-checkmark" 
            color="#10b981" 
            onPress={() => navigation.navigate('Dashboard')} 
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f9' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 24, paddingTop: 10 },
  greeting: { fontSize: 16, color: '#64748b', fontWeight: '500', marginBottom: 4 },
  brand: { fontSize: 26, fontWeight: '800', color: '#0f172a' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#2563eb', justifyContent: 'center', alignItems: 'center', elevation: 4 },
  avatarText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  
  statsRow: { flexDirection: 'row', paddingHorizontal: 20, gap: 12, marginBottom: 30 },
  statBox: { flex: 1, backgroundColor: 'white', padding: 15, borderRadius: 16, alignItems: 'center', elevation: 2, shadowColor: '#94a3b8', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8 },
  statNumber: { fontSize: 24, fontWeight: '900', color: '#1e293b', marginBottom: 4 },
  statLabel: { fontSize: 12, color: '#64748b', fontWeight: '600', textAlign: 'center' },
  
  actionSection: { paddingHorizontal: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#0f172a', marginBottom: 15 },
  
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 20, borderRadius: 20, marginBottom: 16, elevation: 3, shadowColor: '#94a3b8', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 10 },
  iconContainer: { width: 60, height: 60, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  cardTextContainer: { flex: 1 },
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#1e293b', marginBottom: 4 },
  cardSubtitle: { fontSize: 13, color: '#64748b', lineHeight: 18 }
});