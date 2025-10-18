import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../hooks/useAuth';

// Тестовые кейсы
const TEST_CASES = [
  {
    id: 'case-1',
    title: 'Разработка мобильного приложения',
    company: 'ТехноПром',
    difficulty: 'Средний',
    skills: ['React Native', 'TypeScript', 'UI/UX'],
    deadline: '2024-12-01',
    reward: 'Стажировка + 5000₽'
  },
  {
    id: 'case-2',
    title: 'Оптимизация производственного процесса',
    company: 'ПромАвтоматика', 
    difficulty: 'Сложный',
    skills: ['Python', 'Аналитика', 'Процессы'],
    deadline: '2024-11-20',
    reward: 'Контракт + 15000₽'
  }
];

export default function CasesScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [cases, setCases] = useState(TEST_CASES);
  const [loading, setLoading] = useState(false);

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'Начальный': return '#4caf50';
      case 'Средний': return '#ff9800';
      case 'Сложный': return '#f44336';
      default: return '#666';
    }
  };

  const handleApply = (caseItem: any) => {
    if (!user) {
      router.push('/');
      return;
    }
    // Здесь будет логика подачи заявки
    console.log('Подача заявки на:', caseItem.title);
  };

  const renderCase = ({ item }: { item: any }) => (
    <View style={styles.caseCard}>
      <View style={styles.caseHeader}>
        <Text style={styles.caseTitle}>{item.title}</Text>
        <View style={[styles.difficulty, { backgroundColor: getDifficultyColor(item.difficulty) }]}>
          <Text style={styles.difficultyText}>{item.difficulty}</Text>
        </View>
      </View>
      
      <Text style={styles.company}>🏢 {item.company}</Text>
      <Text style={styles.deadline}>📅 До {item.deadline}</Text>
      
      <View style={styles.skills}>
        {item.skills.map((skill: string, index: number) => (
          <Text key={index} style={styles.skill}>#{skill}</Text>
        ))}
      </View>
      
      <Text style={styles.reward}>🎁 {item.reward}</Text>
      
      <TouchableOpacity 
        style={styles.applyButton}
        onPress={() => handleApply(item)}
      >
        <Text style={styles.applyButtonText}>
          {user ? 'Подать заявку' : 'Войдите для участия'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2e86de" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Кейсы и проекты</Text>
      <Text style={styles.subtitle}>Решайте реальные задачи от предприятий</Text>
      
      <FlatList
        data={cases}
        keyExtractor={item => item.id}
        renderItem={renderCase}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa'
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#2c3e50',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 25
  },
  listContent: {
    paddingBottom: 20
  },
  caseCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  caseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10
  },
  caseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
    marginRight: 10
  },
  difficulty: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  difficultyText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold'
  },
  company: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5
  },
  deadline: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 15
  },
  skills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15
  },
  skill: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
    fontSize: 12,
    color: '#1976d2'
  },
  reward: {
    fontSize: 14,
    color: '#27ae60',
    fontWeight: '600',
    marginBottom: 15
  },
  applyButton: {
    backgroundColor: '#2e86de',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center'
  },
  applyButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold'
  }
});