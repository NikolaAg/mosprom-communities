import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import { communityService } from '../../services/communityService';

export default function CreateCommunityScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    company_name: '',
    tags: ''
  });
  const [loading, setLoading] = useState(false);

  const handleCreateCommunity = async () => {
    if (!formData.name || !formData.description || !formData.company_name) {
      Alert.alert('Ошибка', 'Заполните обязательные поля');
      return;
    }

    if (!user) {
      Alert.alert('Ошибка', 'Необходимо войти в систему');
      return;
    }

    setLoading(true);
    try {
      const tagsArray = formData.tags ? formData.tags.split(',').map(tag => tag.trim()) : [];
      
      await communityService.createCommunity({
        name: formData.name,
        description: formData.description,
        company_name: formData.company_name,
        tags: tagsArray,
        created_by: user.id
      });

      Alert.alert('Успех', 'Сообщество создано!');
      router.back();
    } catch (error: any) {
      Alert.alert('Ошибка', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Создать сообщество</Text>

      <TextInput
        style={styles.input}
        placeholder="Название сообщества *"
        value={formData.name}
        onChangeText={(text) => setFormData({...formData, name: text})}
      />

      <TextInput
        style={styles.input}
        placeholder="Название компании *"
        value={formData.company_name}
        onChangeText={(text) => setFormData({...formData, company_name: text})}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Описание сообщества *"
        value={formData.description}
        onChangeText={(text) => setFormData({...formData, description: text})}
        multiline
        numberOfLines={4}
      />

      <TextInput
        style={styles.input}
        placeholder="Теги (через запятую) - AI, Робототехника, Биотех..."
        value={formData.tags}
        onChangeText={(text) => setFormData({...formData, tags: text})}
      />

      <TouchableOpacity 
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleCreateCommunity}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Создание...' : 'Создать сообщество'}
        </Text>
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
    fontSize: 24,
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
  textArea: {
    height: 100,
    textAlignVertical: 'top'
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
  }
});