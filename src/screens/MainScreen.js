import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Временные данные для тестирования
const mockCommunities = [
  { id: '1', name: 'Микроэлектроника Микрон', members: 150, tags: ['AI', 'Чипы'] },
  { id: '2', name: 'Робототехника Москва', members: 89, tags: ['Роботы', 'Автоматизация'] },
  { id: '3', name: 'Биотехнологии будущего', members: 45, tags: ['Биоинженерия', 'Медицина'] },
  { id: '4', name: 'Цифровые двойники', members: 67, tags: ['Моделирование', 'AI'] }
];

export default function MainScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Сообщества предприятий</Text>
      
      <FlatList
        data={mockCommunities}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardMembers}>{item.members} участников</Text>
            <View style={styles.tags}>
              {item.tags.map((tag, index) => (
                <Text key={index} style={styles.tag}>#{tag}</Text>
              ))}
            </View>
          </TouchableOpacity>
        )}
      />
      
      <TouchableOpacity 
        style={styles.profileButton}
        onPress={() => navigation.navigate('Profile')}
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
  header: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20,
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
    color: '#2c3e50'
  },
  cardMembers: { 
    color: '#7f8c8d', 
    marginTop: 5,
    fontSize: 14
  },
  tags: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    marginTop: 10 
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