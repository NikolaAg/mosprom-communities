import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { Community, communityService } from '../services/communityService';

const quickActions = [
  { id: '1', title: 'Все кейсы', icon: '📋', screen: '/cases' },
  { id: '2', title: 'Мои проекты', icon: '⭐', screen: '/profile' },
  { id: '3', title: 'Мероприятия', icon: '📅', screen: '/events' },
  { id: '4', title: 'Создать сообщество', icon: '➕', screen: '/create-community' },
  { id: '5', title: 'Рейтинг', icon: '🏆', screen: '/leaderboard' },
];

export default function MainScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCommunities();
  }, []);

  const loadCommunities = async () => {
    try {
      const data = await communityService.getCommunities();
      setCommunities(data);
    } catch (error) {
      console.error('Error loading communities:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2e86de" />
        <Text style={styles.loadingText}>Загрузка...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        {user ? `Привет, ${user.name}!` : 'Моспром.Сообщества'}
      </Text>
      
      {/* Быстрые действия */}
      <Text style={styles.sectionTitle}>Быстрые действия</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.actionsScroll}>
        {quickActions.map((action) => (
          <TouchableOpacity 
            key={action.id} 
            style={styles.actionCard}
            onPress={() => router.push(action.screen as any)}
          >
            <Text style={styles.actionIcon}>{action.icon}</Text>
            <Text style={styles.actionText}>{action.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Сообщества из базы данных */}
      <Text style={styles.sectionTitle}>Сообщества предприятий</Text>
      {communities.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Пока нет сообществ</Text>
          <Text style={styles.emptySubtext}>Будьте первым, кто создаст сообщество!</Text>
        </View>
      ) : (
        <FlatList
          data={communities}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <View style={styles.cardStats}>
                <Text style={styles.cardMembers}>👥 {item.member_count} участников</Text>
                <Text style={styles.cardCompany}>🏢 {item.company_name}</Text>
              </View>
              <View style={styles.tags}>
                {item.tags.map((tag, index) => (
                  <Text key={index} style={styles.tag}>#{tag}</Text>
                ))}
              </View>
            </TouchableOpacity>
          )}
        />
      )}
      
      {/* Кнопка профиля */}
      <TouchableOpacity 
        style={styles.profileButton}
        onPress={() => router.push('/profile')}
      >
        <Text style={styles.profileButtonText}>👤</Text>
      </TouchableOpacity>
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
    alignItems: 'center',
    backgroundColor: '#f8f9fa'
  },
  loadingText: {
    marginTop: 10,
    color: '#7f8c8d'
  },
  header: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20,
    color: '#2c3e50',
    textAlign: 'center'
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50'
  },
  actionsScroll: {
    marginBottom: 25,
  },
  actionCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginRight: 15,
    alignItems: 'center',
    minWidth: 100,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 8
  },
  actionText: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50'
  },
  card: { 
    backgroundColor: 'white', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  cardTitle: { 
    fontSize: 16, 
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8
  },
  cardStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  cardMembers: {
    fontSize: 14,
    color: '#7f8c8d'
  },
  cardCompany: {
    fontSize: 14,
    color: '#7f8c8d'
  },
  tags: { 
    flexDirection: 'row', 
    flexWrap: 'wrap'
  },
  tag: { 
    backgroundColor: '#e3f2fd', 
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12, 
    marginRight: 8,
    marginBottom: 5,
    fontSize: 12,
    color: '#1976d2'
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8
  },
  emptySubtext: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center'
  },
  profileButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#2e86de',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5
  },
  profileButtonText: { 
    fontSize: 24 
  }
});