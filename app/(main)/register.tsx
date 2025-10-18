import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { authService } from '../../services/authService';

export default function RegisterScreen() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    role: 'student' as 'student' | 'company',
    skills: ''
  });
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!formData.email || !formData.password || !formData.name) {
      Alert.alert('Ошибка', 'Заполните все обязательные поля');
      return;
    }

    setLoading(true);
    try {
      await authService.signUp(
        formData.email,
        formData.password,
        formData.name,
        formData.role
      );
      
      Alert.alert('Успех', 'Регистрация прошла успельно!');
      router.replace('/main');
    } catch (error: any) {
      Alert.alert('Ошибка', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Создать аккаунт</Text>

      <TextInput
        style={styles.input}
        placeholder="ФИО"
        value={formData.name}
        onChangeText={(text) => setFormData({...formData, name: text})}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={formData.email}
        onChangeText={(text) => setFormData({...formData, email: text})}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Пароль"
        value={formData.password}
        onChangeText={(text) => setFormData({...formData, password: text})}
        secureTextEntry
      />

      <View style={styles.roleContainer}>
        <Text style={styles.label}>Тип аккаунта:</Text>
        <View style={styles.roleButtons}>
          <TouchableOpacity
            style={[
              styles.roleButton,
              formData.role === 'student' && styles.roleButtonActive
            ]}
            onPress={() => setFormData({...formData, role: 'student'})}
          >
            <Text style={[
              styles.roleButtonText,
              formData.role === 'student' && styles.roleButtonTextActive
            ]}>Участник</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.roleButton,
              formData.role === 'company' && styles.roleButtonActive
            ]}
            onPress={() => setFormData({...formData, role: 'company'})}
          >
            <Text style={[
              styles.roleButtonText,
              formData.role === 'company' && styles.roleButtonTextActive
            ]}>Предприятие</Text>
          </TouchableOpacity>
        </View>
      </View>

      {formData.role === 'student' && (
        <TextInput
          style={styles.input}
          placeholder="Навыки (через запятую)"
          value={formData.skills}
          onChangeText={(text) => setFormData({...formData, skills: text})}
        />
      )}

      <TouchableOpacity 
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleRegister}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Регистрация...' : 'Создать аккаунт'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.linkButton}
        onPress={() => router.back()}
      >
        <Text style={styles.linkText}>Уже есть аккаунт? Войти</Text>
      </TouchableOpacity>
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
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#2c3e50'
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16
  },
  roleContainer: {
    marginBottom: 20
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#2c3e50'
  },
  roleButtons: {
    flexDirection: 'row',
    gap: 10
  },
  roleButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center'
  },
  roleButtonActive: {
    backgroundColor: '#2e86de',
    borderColor: '#2e86de'
  },
  roleButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666'
  },
  roleButtonTextActive: {
    color: 'white'
  },
  button: {
    backgroundColor: '#2e86de',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },
  buttonDisabled: {
    backgroundColor: '#bdc3c7'
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  linkButton: {
    padding: 15,
    alignItems: 'center',
    marginTop: 10
  },
  linkText: {
    color: '#2e86de',
    fontSize: 16
  }
});