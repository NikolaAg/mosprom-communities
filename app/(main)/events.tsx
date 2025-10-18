import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function EventsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Мероприятия</Text>
      <Text style={styles.subtitle}>Скоро здесь появятся хакатоны и мероприятия</Text>
      
      <View style={styles.comingSoon}>
        <Text style={styles.comingSoonIcon}>📅</Text>
        <Text style={styles.comingSoonText}>Раздел в разработке</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2c3e50',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 40
  },
  comingSoon: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: 'white',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#e9ecef',
    marginTop: 20
  },
  comingSoonIcon: {
    fontSize: 48,
    marginBottom: 20
  },
  comingSoonText: {
    fontSize: 18,
    color: '#7f8c8d',
    textAlign: 'center'
  }
});