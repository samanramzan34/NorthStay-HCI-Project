// NorthStay Mobile App (React Native Entry Point)
// Author: Saman Ramzan (FA24B1-CS-031)
// Screens: Splash, Login, Home, Valleys, HotelList, HotelDetails, RoomSelect, DateGuest, Payment, QRTicket, Profile

import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('Home');
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>NorthStay Pakistan</Text>
        <Text style={styles.subtitle}>Current Screen: {screen}</Text>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.cardTitle}>Eagle's Nest Heritage Resort — Karimabad, Hunza</Text>
        <Text style={styles.price}>PKR 18,500 / night</Text>
        <TouchableOpacity style={styles.btn} onPress={() => setScreen('BookingConfirmed')}>
          <Text style={styles.btnText}>Book Instant Stay</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  header: { backgroundColor: '#0f4c3a', padding: 20 },
  title: { color: '#fff', fontSize: 22, fontWeight: '800' },
  subtitle: { color: '#cbd5e1', marginTop: 4 },
  body: { padding: 16 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#0f172a' },
  price: { fontSize: 16, color: '#0f4c3a', fontWeight: '800', marginVertical: 8 },
  btn: { backgroundColor: '#e67e22', padding: 14, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' }
});
