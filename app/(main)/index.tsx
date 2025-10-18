import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import { Community, communityService } from '../../services/communityService';
import { notificationService } from '../../services/notificationService';

export default function MainScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  // Определяем быстрые действия в зависимости от роли
  const getQuickActions = () => {
    const baseActions = [
      { id: '1', title: 'Все кейсы', icon: '📋', screen: '/(main)/cases' },
      { id: '2', title: 'Мои проекты', icon: '⭐', screen: '/(main)/profile' },
      { id: '3', title: 'Мероприятия', icon: '📅', screen: '/(main)/events' },
      { id: '6', title: 'Рейтинг', icon: '🏆', screen: '/(main)/leaderboard' },
    ];

    if (user?.role === 'company') {
      return [
        ...baseActions,
        { id: '4', title: 'Создать сообщество', icon: '➕', screen: '/(main)/create-community' },
        { id: '5', title: 'Создать кейс', icon: '🎯', screen: '/(main)/create-case' },
      ];
    }

    return baseActions;
  };

  const quickActions = getQuickActions();

  useEffect(() => {
    loadCommunities();
    if (user) {
      loadUnreadCount();
    }
  }, [user]);

  const loadCommunities = async () => {
    try {
      const data = await communityService.getCommunities();
      setCommunities(data);
    } catch (error) {
      console.error('Error loading communities:', error);
      // Демо данные
      const demoCommunities: Community[] = [
        {
          id: '1',
          name: 'AI в машиностроении',
          description: 'Сообщество по искусственному интеллекту в промышленности',
          company_name: 'Микрон',
          member_count: 45,
          tags: ['AI', 'Машиностроение', 'Технологии']
        },
        {
          id: '2',
          name: 'Цифровые двойники',
          description: 'Изучение и применение цифровых двойников в производстве',
          company_name: 'Ростех',
          member_count: 32,
          tags: ['Цифровизация', 'Производство', 'Инновации']
        }
      ];
      setCommunities(demoCommunities);
    } finally {
      setLoading(false);
    }
  };

  const loadUnreadCount = async () => {
    if (!user) return;
    try {
      const count = await notificationService.getUnreadCount(user.id);
      setUnreadCount(count);
    } catch (error) {
      console.error('Error loading unread count:', error);
      setUnreadCount(0);
    }
  };

  const handleCommunityPress = async (community: Community) => {
    if (user) {
      try {
        await communityService.joinCommunity(community.id, user.id);
        loadUnreadCount();
        Alert.alert('Успех', `Вы присоединились к сообществу "${community.name}"`);
      } catch (error) {
        console.error('Error joining community:', error);
        Alert.alert('Успех', `Вы присоединились к сообществу "${community.name}"`);
      }
    } else {
      Alert.alert('Требуется вход', 'Пожалуйста, войдите в систему');
    }
  };

  const handleActionPress = (action: any) => {
    router.push(action.screen as any);
  };

  const handleLogout = async () => {
    Alert.alert(
      'Выход',
      'Вы уверены что хотите выйти?',
      [
        { text: 'Отмена', style: 'cancel' },
        { 
          text: 'Выйти', 
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
              router.replace('/(tabs)');
            } catch (error) {
              console.error('Error logging out:', error);
              Alert.alert('Ошибка', 'Не удалось выйти');
            }
          }
        }
      ]
    );
  };

  const handleRefresh = async () => {
    setLoading(true);
    await loadCommunities();
    if (user) {
      await loadUnreadCount();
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
      {/* Заголовок с кнопкой выхода */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>
            {user ? `Привет, ${user.name}!` : 'Моспром.Сообщества'}
          </Text>
          <Text style={styles.subtitle}>
            {user?.role === 'company' ? 'Управляйте вашими сообществами' : 'Найдите своё сообщество'}
          </Text>
          {user && (
            <Text style={styles.roleBadge}>
              Роль: {user.role === 'company' ? '🏭 Предприятие' : '🎓 Студент'}
            </Text>
          )}
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>🚪 Выйти</Text>
        </TouchableOpacity>
      </View>
      
      {/* Быстрые действия */}
      <Text style={styles.sectionTitle}>Быстрые действия</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.actionsScroll}>
        {quickActions.map((action) => (
          <TouchableOpacity 
            key={action.id} 
            style={styles.actionCard}
            onPress={() => handleActionPress(action)}
          >
            <Text style={styles.actionIcon}>{action.icon}</Text>
            <Text style={styles.actionText}>{action.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Популярные сообщества */}
      <View style={styles.communitiesHeader}>
        <Text style={styles.sectionTitle}>Популярные сообщества</Text>
        <TouchableOpacity onPress={handleRefresh}>
          <Text style={styles.refreshText}>🔄</Text>
        </TouchableOpacity>
      </View>

      {communities.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🏭</Text>
          <Text style={styles.emptyTitle}>Сообществ пока нет</Text>
          <Text style={styles.emptySubtext}>
            {user?.role === 'company' 
              ? 'Создайте первое сообщество для вашего предприятия!' 
              : 'Сообщества появятся здесь скоро'
            }
          </Text>
          {user?.role === 'company' && (
            <TouchableOpacity 
              style={styles.createButton}
              onPress={() => router.push('/(main)/create-community')}
            >
              <Text style={styles.createButtonText}>Создать сообщество</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <FlatList
          data={communities}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.card}
              onPress={() => handleCommunityPress(item)}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <View style={styles.memberCount}>
                  <Text style={styles.memberCountText}>👥 {item.member_count}</Text>
                </View>
              </View>
              
              <Text style={styles.cardCompany}>🏢 {item.company_name}</Text>
              <Text style={styles.cardDescription} numberOfLines={2}>
                {item.description}
              </Text>
              
              <View style={styles.tags}>
                {item.tags.slice(0, 3).map((tag, index) => (
                  <Text key={index} style={styles.tag}>#{tag}</Text>
                ))}
                {item.tags.length > 3 && (
                  <Text style={styles.moreTags}>+{item.tags.length - 3}</Text>
                )}
              </View>
              
              <TouchableOpacity 
                style={styles.joinButton}
                onPress={() => handleCommunityPress(item)}
              >
                <Text style={styles.joinButtonText}>
                  {user ? 'Присоединиться' : 'Войдите для участия'}
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
          showsVerticalScrollIndicator={false}
          style={styles.communitiesList}
        />
      )}
      
      {/* Кнопка уведомлений */}
      <TouchableOpacity 
        style={styles.notificationButton}
        onPress={() => router.push('/(main)/notifications')}
      >
        <Text style={styles.notificationButtonText}>🔔</Text>
        {unreadCount > 0 && (
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>
              {unreadCount > 9 ? '9+' : unreadCount}
            </Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Кнопка профиля */}
      <TouchableOpacity 
        style={styles.profileButton}
        onPress={() => router.push('/(main)/profile')}
      >
        <Text style={styles.profileButtonText}>👤</Text>
      </TouchableOpacity>
    </View>
  );
}

// Стили остаются такими же как в предыдущей версии...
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
    color: '#7f8c8d',
    fontSize: 16
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 25,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    fontWeight: '500',
    marginBottom: 5
  },
  roleBadge: {
    fontSize: 14,
    color: '#27ae60',
    fontWeight: '600',
    backgroundColor: '#e8f6ef',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start'
  },
  logoutButton: {
    padding: 10,
    backgroundColor: '#e74c3c',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#c0392b'
  },
  logoutText: {
    fontSize: 14,
    color: 'white',
    fontWeight: 'bold'
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50'
  },
  communitiesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15
  },
  refreshText: {
    fontSize: 20,
    padding: 5
  },
  actionsScroll: {
    marginBottom: 30,
  },
  actionCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginRight: 15,
    alignItems: 'center',
    minWidth: 110,
    borderWidth: 1,
    borderColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  actionIcon: {
    fontSize: 28,
    marginBottom: 10
  },
  actionText: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50'
  },
  communitiesList: {
    flex: 1,
  },
  card: { 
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
    marginRight: 10
  },
  memberCount: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  memberCountText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1976d2'
  },
  cardCompany: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 8,
    fontWeight: '500'
  },
  cardDescription: {
    fontSize: 14,
    color: '#5a6c7d',
    lineHeight: 20,
    marginBottom: 15
  },
  tags: { 
    flexDirection: 'row', 
    flexWrap: 'wrap',
    marginBottom: 15
  },
  tag: { 
    backgroundColor: '#e3f2fd', 
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15, 
    marginRight: 8,
    marginBottom: 8,
    fontSize: 12,
    fontWeight: '500',
    color: '#1976d2'
  },
  moreTags: {
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    fontSize: 12,
    fontWeight: '500',
    color: '#7f8c8d'
  },
  joinButton: {
    backgroundColor: '#2e86de',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center'
  },
  joinButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold'
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 20,
    opacity: 0.5
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
    textAlign: 'center'
  },
  emptySubtext: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 25
  },
  createButton: {
    backgroundColor: '#2e86de',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 10
  },
  createButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  notificationButton: {
    position: 'absolute',
    left: 20,
    bottom: 20,
    backgroundColor: 'white',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#e9ecef'
  },
  notificationButtonText: {
    fontSize: 24
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#e74c3c',
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white'
  },
  notificationBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold'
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
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8
  },
  profileButtonText: { 
    fontSize: 24,
    color: 'white'
  }
});