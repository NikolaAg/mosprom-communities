import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import { caseService } from '../../services/caseService';
import { Community, communityService } from '../../services/communityService';

export default function CreateCaseScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    company: '',
    difficulty: 'Средний' as 'Начальный' | 'Средний' | 'Сложный',
    required_skills: '',
    deadline: '',
    reward: '',
    community_id: ''
  });

  useEffect(() => {
    loadCommunities();
  }, []);

  const loadCommunities = async () => {
    try {
      const data = await communityService.getCommunities();
      setCommunities(data);
      if (data.length > 0) {
        setFormData(prev => ({ ...prev, community_id: data[0].id }));
      }
    } catch (error) {
      console.error('Error loading communities:', error);
    }
  };

  const handleCreateCase = async () => {
    if (!formData.title || !formData.description || !formData.community_id) {
      Alert.alert('Ошибка', 'Заполните обязательные поля');
      return;
    }

    if (!user) {
      Alert.alert('Ошибка', 'Необходимо войти в систему');
      return;
    }

    setLoading(true);
    try {
      const skillsArray = formData.required_skills 
        ? formData.required_skills.split(',').map(skill => skill.trim()).filter(skill => skill.length > 0)
        : [];

      await caseService.createCase({
        title: formData.title,
        description: formData.description,
        company: formData.company || user.name,
        difficulty: formData.difficulty,
        required_skills: skillsArray,
        deadline: formData.deadline,
        reward: formData.reward,
        community_id: formData.community_id,
        created_by: user.id
      });

      Alert.alert('Успех', 'Кейс создан успешно!');
      router.back();
    } catch (error: any) {
      console.error('Error creating case:', error);
      Alert.alert('Ошибка', error.message || 'Не удалось создать кейс');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Создать кейс</Text>

      <TextInput
        style={styles.input}
        placeholder="Название кейса *"
        value={formData.title}
        onChangeText={(text) => setFormData({...formData, title: text})}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Описание кейса *"
        value={formData.description}
        onChangeText={(text) => setFormData({...formData, description: text})}
        multiline
        numberOfLines={4}
      />

      <TextInput
        style={styles.input}
        placeholder="Компания"
        value={formData.company}
        onChangeText={(text) => setFormData({...formData, company: text})}
      />

      <View style={styles.pickerContainer}>
        <Text style={styles.label}>Сложность:</Text>
        <View style={styles.picker}>
          <TouchableOpacity
            style={[
              styles.difficultyButton,
              formData.difficulty === 'Начальный' && styles.difficultyEasy
            ]}
            onPress={() => setFormData({...formData, difficulty: 'Начальный'})}
          >
            <Text style={styles.difficultyButtonText}>Начальный</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.difficultyButton,
              formData.difficulty === 'Средний' && styles.difficultyMedium
            ]}
            onPress={() => setFormData({...formData, difficulty: 'Средний'})}
          >
            <Text style={styles.difficultyButtonText}>Средний</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.difficultyButton,
              formData.difficulty === 'Сложный' && styles.difficultyHard
            ]}
            onPress={() => setFormData({...formData, difficulty: 'Сложный'})}
          >
            <Text style={styles.difficultyButtonText}>Сложный</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Требуемые навыки (через запятую)"
        value={formData.required_skills}
        onChangeText={(text) => setFormData({...formData, required_skills: text})}
      />

      <TextInput
        style={styles.input}
        placeholder="Дедлайн (ГГГГ-ММ-ДД)"
        value={formData.deadline}
        onChangeText={(text) => setFormData({...formData, deadline: text})}
      />

      <TextInput
        style={styles.input}
        placeholder="Награда за выполнение"
        value={formData.reward}
        onChangeText={(text) => setFormData({...formData, reward: text})}
      />

      <View style={styles.pickerContainer}>
        <Text style={styles.label}>Сообщество:</Text>
        <ScrollView horizontal style={styles.communitiesScroll}>
          {communities.map(community => (
            <TouchableOpacity
              key={community.id}
              style={[
                styles.communityButton,
                formData.community_id === community.id && styles.communityButtonActive
              ]}
              onPress={() => setFormData({...formData, community_id: community.id})}
            >
              <Text style={styles.communityButtonText}>{community.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <TouchableOpacity 
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleCreateCase}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Создание...' : 'Создать кейс'}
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
  pickerContainer: {
    marginBottom: 20
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#2c3e50'
  },
  picker: {
    flexDirection: 'row',
    gap: 10
  },
  difficultyButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center'
  },
  difficultyEasy: {
    backgroundColor: '#4caf50',
    borderColor: '#4caf50'
  },
  difficultyMedium: {
    backgroundColor: '#ff9800',
    borderColor: '#ff9800'
  },
  difficultyHard: {
    backgroundColor: '#f44336', 
    borderColor: '#f44336'
  },
  difficultyButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666'
  },
  communitiesScroll: {
    flexDirection: 'row',
  },
  communityButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 10
  },
  communityButtonActive: {
    backgroundColor: '#2e86de',
    borderColor: '#2e86de'
  },
  communityButtonText: {
    fontSize: 14,
    color: '#666'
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