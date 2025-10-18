import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth, UserRole } from '../../hooks/useAuth';

export default function LoginScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { signIn } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Приводим роль к правильному типу
  const role = (params.role as UserRole) || 'student';

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Ошибка', 'Заполните все поля');
      return;
    }

    setLoading(true);
    try {
      await signIn(email, password, role);
      router.replace('/(main)' as any);
    } catch (error) {
      Alert.alert('Ошибка', 'Неверные учетные данные');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    // Демо-вход для тестирования
    if (role === 'company') {
      setEmail('company@mosprom.ru');
      setPassword('demo123');
    } else {
      setEmail('student@edu.ru');
      setPassword('demo123');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Вход как {role === 'company' ? 'предприятие' : 'студент'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Пароль"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity 
        style={[styles.loginButton, loading && styles.disabledButton]}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.loginButtonText}>
          {loading ? 'Вход...' : 'Войти'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.demoButton}
        onPress={handleDemoLogin}
      >
        <Text style={styles.demoButtonText}>Демо-данные</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backButtonText}>← Назад</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#2c3e50',
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e9ecef',
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: '#2e86de',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  disabledButton: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  demoButton: {
    padding: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  demoButtonText: {
    color: '#7f8c8d',
    fontSize: 14,
  },
  backButton: {
    padding: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#2e86de',
    fontSize: 16,
  },
});