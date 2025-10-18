import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../hooks/useAuth';

export default function WelcomeScreen() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    // Перенаправляем только если пользователь уже авторизован
    if (user && !loading) {
      router.replace('/(main)' as any);
    }
  }, [user, loading]);

  const handleStudentLogin = () => {
    router.push({
      pathname: '/login',
      params: { role: 'student' }
    } as any);
  };

  const handleCompanyLogin = () => {
    router.push({
      pathname: '/login', 
      params: { role: 'company' }
    } as any);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2e86de" />
        <Text style={styles.loadingText}>Проверка авторизации...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Заголовок */}
      <View style={styles.header}>
        <Text style={styles.logo}>🏭</Text>
        <Text style={styles.title}>Моспром.Сообщества</Text>
        <Text style={styles.subtitle}>
          Присоединяйтесь к сообществам промышленных предприятий Москвы
        </Text>
      </View>

      {/* Кнопки входа */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.studentButton]}
          onPress={handleStudentLogin}
        >
          <Text style={styles.buttonIcon}>🎓</Text>
          <Text style={styles.buttonTitle}>Я студент</Text>
          <Text style={styles.buttonSubtitle}>
            Найдите сообщества по интересам, участвуйте в проектах
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.companyButton]}
          onPress={handleCompanyLogin}
        >
          <Text style={styles.buttonIcon}>🏭</Text>
          <Text style={styles.buttonTitle}>Я предприятие</Text>
          <Text style={styles.buttonSubtitle}>
            Создавайте сообщества, публикуйте кейсы и мероприятия
          </Text>
        </TouchableOpacity>
      </View>

      {/* Дополнительная информация */}
      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Возможности платформы:</Text>
        <View>
          <Text style={styles.feature}>• Сообщества по технологиям</Text>
          <Text style={styles.feature}>• Проекты и кейсы от предприятий</Text>
          <Text style={styles.feature}>• Мероприятия и хакатоны</Text>
          <Text style={styles.feature}>• Рейтинги и достижения</Text>
        </View>
      </View>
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
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa'
  },
  loadingText: {
    marginTop: 10,
    color: '#7f8c8d',
    fontSize: 16
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
  },
  logo: {
    fontSize: 64,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonsContainer: {
    marginBottom: 40,
  },
  button: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  studentButton: {
    borderLeftWidth: 4,
    borderLeftColor: '#2e86de',
  },
  companyButton: {
    borderLeftWidth: 4,
    borderLeftColor: '#27ae60',
  },
  buttonIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  buttonTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  buttonSubtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 18,
  },
  infoSection: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'center',
  },
  feature: {
    fontSize: 14,
    color: '#5a6c7d',
    marginBottom: 8,
    lineHeight: 20,
  },
});