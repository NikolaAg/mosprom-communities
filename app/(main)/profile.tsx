import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const userData = {
  name: 'Иван Петров',
  role: 'Студент МГТУ им. Баумана',
  level: 12,
  rating: 845,
  skills: ['Python', 'JavaScript', 'React Native', 'AI/ML', 'Робототехника', 'Data Science'],
  communities: ['Микроэлектроника Микрон', 'Робототехника Москва', 'Биотехнологии будущего'],
  badges: [
    { id: '1', name: 'Первый кейс', icon: '🎯', earned: true },
    { id: '2', name: 'Активный участник', icon: '💪', earned: true },
    { id: '3', name: 'Эксперт AI', icon: '🧠', earned: true },
    { id: '4', name: 'Лидер сообщества', icon: '👑', earned: false },
    { id: '5', name: 'Хакатон победитель', icon: '🏆', earned: false },
    { id: '6', name: 'Ментор', icon: '📚', earned: false },
  ],
  completedCases: 7,
  eventsAttended: 12
};

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      {/* Заголовок и статистика */}
      <View style={styles.header}>
        <Text style={styles.title}>Мой профиль</Text>
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.level}</Text>
            <Text style={styles.statLabel}>Уровень</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.rating}</Text>
            <Text style={styles.statLabel}>Рейтинг</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.completedCases}</Text>
            <Text style={styles.statLabel}>Кейсы</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userData.eventsAttended}</Text>
            <Text style={styles.statLabel}>Мероприятия</Text>
          </View>
        </View>
      </View>

      {/* Информация пользователя */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{userData.name}</Text>
        <Text style={styles.sectionSubtitle}>{userData.role}</Text>
        
        {/* Прогресс бар уровня */}
        <View style={styles.levelContainer}>
          <View style={styles.levelBar}>
            <View style={[styles.levelProgress, { width: '65%' }]} />
          </View>
          <Text style={styles.levelText}>65% до уровня {userData.level + 1}</Text>
        </View>
      </View>

      {/* Навыки */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Мои навыки</Text>
        <View style={styles.skills}>
          {userData.skills.map((skill, index) => (
            <Text key={index} style={styles.skill}>#{skill}</Text>
          ))}
        </View>
      </View>

      {/* Достижения и бейджи */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Мои достижения</Text>
        <View style={styles.badges}>
          {userData.badges.map((badge) => (
            <View key={badge.id} style={[
              styles.badge, 
              !badge.earned && styles.badgeLocked
            ]}>
              <Text style={styles.badgeIcon}>{badge.icon}</Text>
              <Text style={[
                styles.badgeName,
                !badge.earned && styles.badgeNameLocked
              ]}>{badge.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Сообщества */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Мои сообщества</Text>
        {userData.communities.map((community, index) => (
          <Text key={index} style={styles.community}>• {community}</Text>
        ))}
      </View>

      {/* Кнопка назад */}
      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Назад</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: {
    marginBottom: 20
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 15, 
    textAlign: 'center',
    color: '#2c3e50'
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  statItem: {
    alignItems: 'center'
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2e86de'
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 5
  },
  section: { 
    backgroundColor: 'white', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 5,
    color: '#2c3e50'
  },
  sectionSubtitle: { 
    color: '#666',
    marginBottom: 15
  },
  levelContainer: {
    marginTop: 10
  },
  levelBar: {
    height: 8,
    backgroundColor: '#ecf0f1',
    borderRadius: 4,
    overflow: 'hidden'
  },
  levelProgress: {
    height: '100%',
    backgroundColor: '#2e86de',
    borderRadius: 4
  },
  levelText: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 5,
    textAlign: 'center'
  },
  skills: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    marginTop: 10 
  },
  skill: { 
    backgroundColor: '#e3f2fd', 
    padding: 8, 
    borderRadius: 15, 
    marginRight: 10,
    marginBottom: 10,
    color: '#1976d2',
    fontSize: 14
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10
  },
  badge: {
    width: '48%',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#e8f5e8',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#4caf50'
  },
  badgeLocked: {
    backgroundColor: '#f5f5f5',
    borderColor: '#ddd'
  },
  badgeIcon: {
    fontSize: 24,
    marginBottom: 5
  },
  badgeName: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50'
  },
  badgeNameLocked: {
    color: '#bdc3c7'
  },
  community: { 
    marginBottom: 8, 
    fontSize: 16,
    color: '#2c3e50'
  },
  button: {
    backgroundColor: '#2e86de',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  }
});