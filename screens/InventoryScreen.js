import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import { collection, addDoc, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig';

export default function InventoryScreen() {
  const [inventory, setInventory] = useState([]);
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('');

  // 1. Fetch real-time inventory data
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'inventory'), (snapshot) => {
      const itemList = [];
      snapshot.forEach((doc) => {
        itemList.push({ id: doc.id, ...doc.data() });
      });
      setInventory(itemList);
    });
    return () => unsubscribe();
  }, []);

  // 2. Function to add a brand new item to the database
  const handleAddItem = async () => {
    if (!itemName || !quantity) {
      Alert.alert('Missing Info', 'Please provide both item name and quantity.');
      return;
    }

    try {
      await addDoc(collection(db, 'inventory'), {
        itemName: itemName,
        quantity: parseInt(quantity, 10), // Ensures it saves as a number, not text
      });
      setItemName('');
      setQuantity('');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Could not add item.');
    }
  };

  // 3. Function to increase or decrease stock (+ / - buttons)
  const handleUpdateStock = async (itemId, currentQty, change) => {
    const newQty = currentQty + change;
    if (newQty < 0) return; // Prevents negative stock

    try {
      const itemRef = doc(db, 'inventory', itemId);
      await updateDoc(itemRef, { quantity: newQty });
    } catch (error) {
      console.error(error);
    }
  };

  const renderInventoryCard = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.itemName}>{item.itemName}</Text>
      
      <View style={styles.quantityContainer}>
        <TouchableOpacity style={styles.qtyButton} onPress={() => handleUpdateStock(item.id, item.quantity, -1)}>
          <Text style={styles.qtyButtonText}>-</Text>
        </TouchableOpacity>
        
        <Text style={styles.qtyText}>{item.quantity}</Text>
        
        <TouchableOpacity style={styles.qtyButton} onPress={() => handleUpdateStock(item.id, item.quantity, 1)}>
          <Text style={styles.qtyButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inventory Management</Text>

      {/* Form to Add New Item */}
      <View style={styles.addForm}>
        <TextInput 
          style={[styles.input, { flex: 2, marginRight: 10 }]} 
          placeholder="Item Name (e.g. Brooms)" 
          value={itemName} 
          onChangeText={setItemName} 
        />
        <TextInput 
          style={[styles.input, { flex: 1, marginRight: 10 }]} 
          placeholder="Qty" 
          keyboardType="numeric" 
          value={quantity} 
          onChangeText={setQuantity} 
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* List of Current Inventory */}
      <FlatList
        data={inventory}
        keyExtractor={(item) => item.id}
        renderItem={renderInventoryCard}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f3f4f6' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1f2937', marginBottom: 20 },
  addForm: { flexDirection: 'row', marginBottom: 20 },
  input: { backgroundColor: 'white', padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#d1d5db' },
  addButton: { backgroundColor: '#2563EB', paddingHorizontal: 20, justifyContent: 'center', borderRadius: 8 },
  addButtonText: { color: 'white', fontWeight: 'bold' },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb', elevation: 2 },
  itemName: { fontSize: 18, fontWeight: '600', color: '#374151', flex: 1 },
  quantityContainer: { flexDirection: 'row', alignItems: 'center' },
  qtyButton: { backgroundColor: '#e5e7eb', width: 35, height: 35, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  qtyButtonText: { fontSize: 20, fontWeight: 'bold', color: '#4b5563' },
  qtyText: { fontSize: 18, fontWeight: 'bold', marginHorizontal: 15, minWidth: 25, textAlign: 'center' }
});