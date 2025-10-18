import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'company';
  skills: string[];
  level: number;
  rating: number;
  created_at: string;
}

// Простые тестовые пользователи для отладки
const TEST_USERS: Record<string, User> = {
  'student@test.ru': {
    id: 'test-student-001',
    email: 'student@test.ru',
    name: 'Тестовый Студент',
    role: 'student',
    skills: ['JavaScript', 'React', 'TypeScript'],
    level: 5,
    rating: 350,
    created_at: new Date().toISOString()
  },
  'company@test.ru': {
    id: 'test-company-001',
    email: 'company@test.ru',
    name: 'ТехноПром',
    role: 'company',
    skills: ['Промышленность', 'Производство'],
    level: 1,
    rating: 0,
    created_at: new Date().toISOString()
  }
};

// Текущий пользователь (для имитации сессии)
let currentUser: User | null = null;

export const authService = {
  // Упрощенная регистрация
  async signUp(email: string, password: string, name: string, role: 'student' | 'company', skills: string = ''): Promise<{ user: User; session: any }> {
    console.log('🔐 Регистрация:', { email, name, role });
    
    try {
      // Для тестирования используем простую логику
      if (TEST_USERS[email]) {
        // Пользователь уже существует
        const user = TEST_USERS[email];
        currentUser = user;
        await AsyncStorage.setItem('current_user', JSON.stringify(user));
        return { user, session: null };
      }

      // Создаем нового тестового пользователя
      const newUser: User = {
        id: `user-${Date.now()}`,
        email,
        name,
        role,
        skills: skills ? skills.split(',').map(s => s.trim()).filter(s => s.length > 0) : [],
        level: 1,
        rating: 0,
        created_at: new Date().toISOString()
      };

      // Сохраняем в тестовые данные
      TEST_USERS[email] = newUser;
      currentUser = newUser;
      
      // Сохраняем в AsyncStorage
      await AsyncStorage.setItem('current_user', JSON.stringify(newUser));
      
      console.log('✅ Пользователь создан:', newUser);
      return { user: newUser, session: null };

    } catch (error: any) {
      console.error('❌ Ошибка регистрации:', error);
      throw new Error(`Ошибка регистрации: ${error.message}`);
    }
  },

  // Упрощенный вход
  async signIn(email: string, password: string): Promise<{ user: User; session: any }> {
    console.log('🔑 Вход:', email);
    
    try {
      // Проверяем тестовых пользователей
      if (TEST_USERS[email]) {
        const user = TEST_USERS[email];
        currentUser = user;
        await AsyncStorage.setItem('current_user', JSON.stringify(user));
        console.log('✅ Вход выполнен:', user.name);
        return { user, session: null };
      }

      // Создаем нового пользователя если не существует
      const newUser: User = {
        id: `user-${Date.now()}`,
        email,
        name: email.split('@')[0],
        role: 'student',
        skills: [],
        level: 1,
        rating: 0,
        created_at: new Date().toISOString()
      };

      TEST_USERS[email] = newUser;
      currentUser = newUser;
      await AsyncStorage.setItem('current_user', JSON.stringify(newUser));
      
      console.log('✅ Новый пользователь создан:', newUser);
      return { user: newUser, session: null };

    } catch (error: any) {
      console.error('❌ Ошибка входа:', error);
      throw new Error(`Ошибка входа: ${error.message}`);
    }
  },

  // Выход
  async signOut(): Promise<void> {
    try {
      currentUser = null;
      await AsyncStorage.removeItem('current_user');
      console.log('✅ Выход выполнен');
    } catch (error) {
      console.error('❌ Ошибка выхода:', error);
      throw error;
    }
  },

  // Получение текущего пользователя
  async getCurrentUser(): Promise<User | null> {
    // Если уже есть в памяти, возвращаем
    if (currentUser) {
      return currentUser;
    }

    try {
      const userData = await AsyncStorage.getItem('current_user');
      if (userData) {
        currentUser = JSON.parse(userData);
        return currentUser;
      }
      return null;
    } catch (error) {
      console.error('❌ Ошибка получения пользователя:', error);
      return null;
    }
  },

  // Слушатель изменения состояния аутентификации
  onAuthStateChange(callback: (user: User | null) => void) {
    // Проверяем текущего пользователя при запуске
    this.getCurrentUser().then(user => {
      callback(user);
    });

    return {
      data: {
        subscription: {
          unsubscribe: () => {} // Заглушка
        }
      }
    };
  }
};