import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const leaderboardData = [
  { id: '1', name: 'Алексей Иванов', rating: 1245, level: 15, position: 1 },
  { id: '2', name: 'Мария Петрова', rating: 1180, level: 14, position: 2 },
  { id: '3', name: 'Дмитрий Сидоров', rating: 1120, level: 13, position: 3 },
  { id: '4', name: 'Иван Петров', rating: 845, level: 12, position: 4 },
  { id: '5', name: 'Анна Козлова', rating: 780, level: 11, position: 5 },
  { id: '6', name: 'Сергей Волков', rating: 720, level: 11, position: 6 },
];

export default function LeaderboardScreen() {
  const getPositionColor = (position: number) => {
    switch(position) {
      case 1: return '#ffd700'; // золото
      case 2: return '#c0c0c0'; // серебро
      case 3: return '#cd7f32'; // бронза
      default: return '#2e86de';
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.leaderboardItem}>
      <View style={[styles.position, { backgroundColor: getPositionColor(item.position) }]}>
        <Text style={styles.positionText}>{item.position}</Text>
      </View>
      
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userLevel}>Уровень {item.level}</Text>
      </View>
      
      <View style={styles.rating}>
        <Text style={styles.ratingText}>{item.rating}</Text>
        <Text style={styles.ratingLabel}>рейтинг</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Рейтинг участников</Text>
      <Text style={styles.subtitle}>Топ самых активных участников сообществ</Text>
      
      <FlatList
        data={leaderboardData}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        style={styles.list}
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
  header: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 5,
    color: '#2c3e50',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 20,
    textAlign: 'center'
  },
  list: {
    flex: 1,
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  position: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15
  },
  positionText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  userInfo: {
    flex: 1
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4
  },
  userLevel: {
    fontSize: 14,
    color: '#7f8c8d'
  },
  rating: {
    alignItems: 'flex-end'
  },
  ratingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e86de'
  },
  ratingLabel: {
    fontSize: 12,
    color: '#7f8c8d'
  }
});