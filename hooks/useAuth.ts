import { useEffect, useState } from 'react';
import { authService, User } from '../services/authService';

export type UserRole = 'student' | 'company';
export type UserWithRole = User & { role?: UserRole };

export function useAuth() {
  const [user, setUser] = useState<UserWithRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();

    const { data: { subscription } } = authService.onAuthStateChange((authData: any) => {
      if (authData && 'user' in authData) {
        const userData = authData.user as User;
        setUser(userData as UserWithRole);
      } else if (authData && 'id' in authData) {
        setUser(authData as UserWithRole);
      } else {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkUser = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      // НЕ создаем демо-пользователя автоматически!
      setUser(currentUser as UserWithRole);
    } catch (error) {
      console.error('Auth check error:', error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string, role: UserRole) => {
    try {
      // Для демо - создаем пользователя по роли только при явном входе
      const userData: UserWithRole = {
        id: role === 'company' ? 'demo-company-1' : 'demo-student-1',
        email: email,
        name: role === 'company' ? 'Тестовое Предприятие' : 'Тестовый Студент',
        role: role,
        skills: role === 'company' ? [] : ['React Native', 'TypeScript'],
        avatar_url: '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      setUser(userData);
      return userData;
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await authService.signOut();
      setUser(null);
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  };

  return { user, loading, signIn, signOut };
}