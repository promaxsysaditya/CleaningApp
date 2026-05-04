// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image, Platform } from 'react-native';import * as ImagePicker from 'expo-image-picker';
// import { Ionicons } from '@expo/vector-icons';
// import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
// import { useTranslation } from 'react-i18next';

// export default function WorkerScreen() {
//   const [form, setForm] = useState({ name: '', phone: '', address: '', aadhar: '', area: '', image: null });

//   const { t, i18n } = useTranslation();

//   const toggleLanguage = () => {
//     const current = i18n.language;
//     if (current === 'en') i18n.changeLanguage('hi');
//     else if (current === 'hi') i18n.changeLanguage('mr');
//     else i18n.changeLanguage('en');
//   };

//   const pickImage = async () => {
//     let result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: false,
//       quality: 0.5,
//     });
//     if (!result.canceled) setForm({...form, image: result.assets[0].uri});
//   };

//   const submit = () => {
//     if (!form.name || form.aadhar.length !== 12) {
//       return Alert.alert("Error", "Please check Name and 12-digit Aadhar.");
//     }
//     Alert.alert("Success", "Registration data prepared for sync.");
//   };

//   return (
//     // 2. Use the new wrapper. It replaces both KeyboardAvoidingView and ScrollView.
//     <KeyboardAwareScrollView 
//       style={styles.container}
//       contentContainerStyle={{ paddingBottom: 40 }}
//       showsVerticalScrollIndicator={false}
//       enableOnAndroid={true} // This forces Android to behave properly
//       extraScrollHeight={Platform.OS === 'android' ? 20 : 0} // Gives a little extra visual breathing room above the keyboard
//       keyboardShouldPersistTaps="handled"
//     >
//       <Text style={styles.label}>Full Name</Text>
//       <TextInput style={styles.input} placeholder="e.g. Akash Sharma" value={form.name} onChangeText={(v) => setForm({...form, name: v})} />

//       <Text style={styles.label}>Phone Number</Text>
//       <TextInput style={styles.input} placeholder="10-digit mobile" keyboardType="phone-pad" value={form.phone} onChangeText={(v) => setForm({...form, phone: v})} />

//       <Text style={styles.label}>Residential Address</Text>
//       <TextInput style={[styles.input, {height: 80}]} multiline placeholder="Street, Landmark, City" value={form.address} onChangeText={(v) => setForm({...form, address: v})} />

//       <Text style={styles.label}>Aadhar Number (12 Digits)</Text>
//       <TextInput style={styles.input} placeholder="0000 0000 0000" keyboardType="numeric" maxLength={12} value={form.aadhar} onChangeText={(v) => setForm({...form, aadhar: v})} />

//       <Text style={styles.label}>Area / Village</Text>
//       <TextInput style={styles.input} placeholder="e.g. Ward 4, Pune" value={form.area} onChangeText={(v) => setForm({...form, area: v})} />

//       <TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
//         <Ionicons name="camera" size={24} color="#64748b" />
//         <Text style={styles.uploadText}>{form.image ? "ID Attached" : "Upload Govt ID Photo"}</Text>
//       </TouchableOpacity>
      
//       {form.image && <Image source={{uri: form.image}} style={styles.preview} resizeMode="contain" />}

//       <TouchableOpacity style={styles.submitBtn} onPress={submit}>
//         <Text style={styles.submitText}>Submit Registration</Text>
//       </TouchableOpacity>
//     </KeyboardAwareScrollView>
//   );
// }
// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, backgroundColor: '#f8fafc' },
//   label: { fontSize: 14, fontWeight: '700', color: '#475569', marginBottom: 8 },
//   input: { backgroundColor: 'white', padding: 15, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: '#e2e8f0' },
//   uploadBtn: { borderStyle: 'dashed', borderWidth: 2, borderColor: '#cbd5e1', padding: 20, borderRadius: 12, alignItems: 'center', marginBottom: 15 },
//   uploadText: { color: '#64748b', fontWeight: 'bold', marginTop: 5 },
//   preview: { width: '100%', height: 250, borderRadius: 12, marginBottom: 20, backgroundColor: '#e2e8f0' },
//   submitBtn: { backgroundColor: '#2563eb', padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 40 },
//   submitText: { color: 'white', fontWeight: 'bold', fontSize: 18 }
// });








import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useTranslation } from 'react-i18next';

export default function WorkerScreen() {
  // 1. Form State
  const [form, setForm] = useState({ name: '', phone: '', address: '', aadhar: '', area: '', image: null });
  
  // 2. Translation Hooks
  const { t, i18n } = useTranslation();

  // 3. Language Toggle Function (Cycles: English -> Hindi -> Marathi)
  const toggleLanguage = () => {
    const current = i18n.language;
    if (current === 'en') i18n.changeLanguage('hi');
    else if (current === 'hi') i18n.changeLanguage('mr');
    else i18n.changeLanguage('en');
  };

  // 4. Image Picker (allowsEditing: false fixes the Android invisible button bug)
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false, 
      quality: 0.5,
    });
    
    if (!result.canceled) {
      setForm({...form, image: result.assets[0].uri});
    }
  };

  // 5. Form Submission
  const submit = () => {
    if (!form.name || form.aadhar.length !== 12) {
      return Alert.alert("Error", "Please check Name and ensure Aadhar is 12 digits.");
    }
    
    // Note: This is where your Firebase or Cloudinary upload logic from earlier will go
    Alert.alert("Success", "Registration data prepared for sync.");
  };

  return (
    <KeyboardAwareScrollView 
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      enableOnAndroid={true}
      extraScrollHeight={Platform.OS === 'android' ? 20 : 0}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {/* Language Toggle Button */}
      <TouchableOpacity style={styles.langButton} onPress={toggleLanguage}>
        <Ionicons name="language" size={20} color="#2563eb" />
        <Text style={styles.langText}>{t('switch_lang')}</Text>
      </TouchableOpacity>

      {/* Form Fields */}
      <Text style={styles.label}>{t('full_name')}</Text>
      <TextInput 
        style={styles.input} 
        value={form.name} 
        onChangeText={(v) => setForm({...form, name: v})} 
      />

      <Text style={styles.label}>{t('phone')}</Text>
      <TextInput 
        style={styles.input} 
        keyboardType="phone-pad" 
        value={form.phone} 
        onChangeText={(v) => setForm({...form, phone: v})} 
      />

      <Text style={styles.label}>{t('address')}</Text>
      <TextInput 
        style={[styles.input, {height: 80}]} 
        multiline 
        value={form.address} 
        onChangeText={(v) => setForm({...form, address: v})} 
      />

      <Text style={styles.label}>{t('aadhar')}</Text>
      <TextInput 
        style={styles.input} 
        keyboardType="numeric" 
        maxLength={12} 
        value={form.aadhar} 
        onChangeText={(v) => setForm({...form, aadhar: v})} 
      />

      <Text style={styles.label}>{t('area')}</Text>
      <TextInput 
        style={styles.input} 
        value={form.area} 
        onChangeText={(v) => setForm({...form, area: v})} 
      />

      {/* Image Upload Area */}
      <TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
        <Ionicons name="camera" size={24} color="#64748b" />
        <Text style={styles.uploadText}>
          {form.image ? "ID Attached" : t('upload_id')}
        </Text>
      </TouchableOpacity>
      
      {/* Image Preview (resizeMode="contain" ensures no edges are cut off) */}
      {form.image && (
        <Image 
          source={{uri: form.image}} 
          style={styles.preview} 
          resizeMode="contain" 
        />
      )}

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitBtn} onPress={submit}>
        <Text style={styles.submitText}>{t('submit')}</Text>
      </TouchableOpacity>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#f8fafc' 
  },
  langButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    alignSelf: 'flex-end', 
    backgroundColor: '#e0e7ff', 
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    borderRadius: 20, 
    marginBottom: 15 
  },
  langText: { 
    marginLeft: 6, 
    color: '#2563eb', 
    fontWeight: 'bold' 
  },
  label: { 
    fontSize: 14, 
    fontWeight: '700', 
    color: '#475569', 
    marginBottom: 8 
  },
  input: { 
    backgroundColor: 'white', 
    padding: 15, 
    borderRadius: 12, 
    marginBottom: 20, 
    borderWidth: 1, 
    borderColor: '#e2e8f0' 
  },
  uploadBtn: { 
    borderStyle: 'dashed', 
    borderWidth: 2, 
    borderColor: '#cbd5e1', 
    padding: 20, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginBottom: 15 
  },
  uploadText: { 
    color: '#64748b', 
    fontWeight: 'bold', 
    marginTop: 5 
  },
  preview: { 
    width: '100%', 
    height: 250, 
    borderRadius: 12, 
    marginBottom: 20, 
    backgroundColor: '#e2e8f0' 
  },
  submitBtn: { 
    backgroundColor: '#2563eb', 
    padding: 18, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginBottom: 40 
  },
  submitText: { 
    color: 'white', 
    fontWeight: 'bold', 
    fontSize: 18 
  }
});