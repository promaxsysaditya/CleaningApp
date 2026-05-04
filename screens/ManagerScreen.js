import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, TextInput, Alert, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ManagerScreen() {
  const [activeTab, setActiveTab] = useState('workers'); // 'workers', 'inventory', 'tracking'
  
  // Logic States
  const [workers, setWorkers] = useState([
    {id: 'w1', name: 'Rahul Patil', status: 'Active', area: 'Ward 2'},
    {id: 'w2', name: 'Priya Sharma', status: 'Active', area: 'Ward 4'}
  ]);
  const [inventory, setInventory] = useState([
    {id: 'i1', name: 'Industrial Vacuum', qty: 5},
    {id: 'i2', name: 'Floor Mop Kit', qty: 10}
  ]);
  const [trackingLogs, setTrackingLogs] = useState([
    {id: 'l1', worker: 'Rahul Patil', item: 'Industrial Vacuum', startTime: new Date(Date.now() - 3600000), status: 'In Use'}
  ]);

  // Helper to calculate time spent
  const getDuration = (start) => {
    const mins = Math.floor((new Date() - start) / 60000);
    return mins > 60 ? `${Math.floor(mins/60)}h ${mins%60}m` : `${mins} mins`;
  };

  // Function to Handle Checkout (Assignment)
  const handleCheckout = (worker, item) => {
    const newLog = {
      id: Date.now().toString(),
      worker: worker.name,
      item: item.name,
      startTime: new Date(),
      status: 'In Use'
    };
    setTrackingLogs([newLog, ...trackingLogs]);
    Alert.alert("Success", `${item.name} assigned to ${worker.name}`);
    setActiveTab('tracking');
  };

  const TabButton = ({ name, label, icon }) => (
    <TouchableOpacity 
      style={[styles.tab, activeTab === name && styles.activeTab]} 
      onPress={() => setActiveTab(name)}
    >
      <Ionicons name={icon} size={18} color={activeTab === name ? 'white' : '#64748b'} />
      <Text style={[styles.tabLabel, activeTab === name && styles.activeTabLabel]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        <TabButton name="workers" label="Staff" icon="people" />
        <TabButton name="inventory" label="Stock" icon="cube" />
        <TabButton name="tracking" label="Live Tracking" icon="timer" />
      </View>

      {activeTab === 'workers' && (
        <FlatList 
          data={workers}
          contentContainerStyle={styles.listPadding}
          renderItem={({item}) => (
            <View style={styles.card}>
              <View style={styles.row}>
                <View><Text style={styles.cardTitle}>{item.name}</Text><Text style={styles.cardSub}>{item.area}</Text></View>
                <Text style={styles.status}>{item.status}</Text>
              </View>
            </View>
          )}
        />
      )}

      {activeTab === 'inventory' && (
        <FlatList 
          data={inventory}
          contentContainerStyle={styles.listPadding}
          renderItem={({item}) => (
            <View style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.qtyText}>Stock: {item.qty}</Text>
              </View>
              {/* ASSET ASSIGNMENT TRIGGER */}
              <TouchableOpacity 
                style={styles.assignBtn} 
                onPress={() => {
                   Alert.alert("Assign Item", `Who is taking the ${item.name}?`, 
                   workers.map(w => ({text: w.name, onPress: () => handleCheckout(w, item)})))
                }}
              >
                <Text style={styles.assignText}>Assign to Worker</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      {activeTab === 'tracking' && (
        <FlatList 
          data={trackingLogs}
          contentContainerStyle={styles.listPadding}
          renderItem={({item}) => (
            <View style={[styles.card, {borderColor: '#2563eb', borderWidth: 1}]}>
              <View style={styles.row}>
                <View>
                  <Text style={styles.cardTitle}>{item.item}</Text>
                  <Text style={styles.cardSub}>User: {item.worker}</Text>
                </View>
                <View style={styles.timeBox}>
                   <Ionicons name="time-outline" size={16} color="#2563eb" />
                   <Text style={styles.timerText}>{getDuration(item.startTime)}</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.returnBtn} onPress={() => Alert.alert("Return", "Item marked as returned.")}>
                <Text style={styles.returnText}>Mark as Returned</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  tabBar: { flexDirection: 'row', padding: 12, backgroundColor: 'white', elevation: 3, gap: 8 },
  tab: { flex: 1, flexDirection: 'row', padding: 10, justifyContent: 'center', alignItems: 'center', borderRadius: 12 },
  activeTab: { backgroundColor: '#1e293b' },
  tabLabel: { marginLeft: 6, fontWeight: '700', color: '#64748b', fontSize: 13 },
  activeTabLabel: { color: 'white' },
  listPadding: { padding: 20 },
  card: { backgroundColor: 'white', padding: 18, borderRadius: 16, marginBottom: 15, elevation: 2, borderLeftWidth: 5, borderLeftColor: '#e2e8f0' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 17, fontWeight: 'bold', color: '#1e293b' },
  cardSub: { color: '#64748b', fontSize: 13, marginTop: 2 },
  status: { color: '#16a34a', fontWeight: 'bold', fontSize: 12 },
  qtyText: { fontWeight: 'bold', color: '#2563eb' },
  assignBtn: { backgroundColor: '#f1f5f9', padding: 10, borderRadius: 10, marginTop: 12, alignItems: 'center' },
  assignText: { color: '#1e293b', fontWeight: 'bold', fontSize: 13 },
  returnBtn: { backgroundColor: '#1e293b', padding: 10, borderRadius: 10, marginTop: 12, alignItems: 'center' },
  returnText: { color: 'white', fontWeight: 'bold' },
  timeBox: { alignItems: 'flex-end' },
  timerText: { color: '#2563eb', fontWeight: 'bold', fontSize: 14 }
});