import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function CreateCommunityScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Создать сообщество</Text>
      <Text style={styles.subtitle}>Скоро здесь появится конструктор сообществ</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2c3e50'
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#7f8c8d'
  }
});