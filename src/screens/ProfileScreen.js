import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Мой профиль</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Иван Петров</Text>
        <Text style={styles.sectionSubtitle}>Студент МГТУ им. Баумана</Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Мои навыки</Text>
        <View style={styles.skills}>
          <Text style={styles.skill}>Python</Text>
          <Text style={styles.skill}>JavaScript</Text>
          <Text style={styles.skill}>React Native</Text>
          <Text style={styles.skill}>AI/ML</Text>
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Мои сообщества</Text>
        <Text style={styles.community}>• Микроэлектроника Микрон</Text>
        <Text style={styles.community}>• Робототехника Москва</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Назад</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  section: { 
    backgroundColor: 'white', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  sectionSubtitle: { color: '#666' },
  skills: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 },
  skill: { 
    backgroundColor: '#e3f2fd', 
    padding: 8, 
    borderRadius: 15, 
    marginRight: 10,
    marginBottom: 10,
    color: '#1976d2'
  },
  community: { marginBottom: 5, fontSize: 16 },
  button: {
    backgroundColor: '#2e86de',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  }
});