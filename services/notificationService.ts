// Упрощенный сервис уведомлений для тестирования
export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  related_entity_type?: string;
  related_entity_id?: string;
  is_read: boolean;
  created_at: string;
}

// Тестовые уведомления
const TEST_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    user_id: 'test-student-001',
    title: 'Добро пожаловать!',
    message: 'Вы успешно зарегистрировались в системе Моспром.Сообщества',
    type: 'success',
    is_read: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'notif-2', 
    user_id: 'test-student-001',
    title: 'Новые кейсы доступны',
    message: 'Появились новые кейсы от предприятий Москвы',
    type: 'info',
    is_read: false,
    created_at: new Date().toISOString()
  }
];

export const notificationService = {
  // Получить уведомления пользователя
  async getUserNotifications(userId: string): Promise<Notification[]> {
    // Имитируем задержку сети
    await new Promise(resolve => setTimeout(resolve, 500));
    return TEST_NOTIFICATIONS.filter(n => n.user_id === userId);
  },

  // Создать уведомление
  async createNotification(notification: Omit<Notification, 'id' | 'created_at'>): Promise<Notification> {
    const newNotification: Notification = {
      ...notification,
      id: `notif-${Date.now()}`,
      created_at: new Date().toISOString()
    };
    
    TEST_NOTIFICATIONS.push(newNotification);
    return newNotification;
  },

  // Пометить как прочитанное
  async markAsRead(notificationId: string): Promise<Notification> {
    const notification = TEST_NOTIFICATIONS.find(n => n.id === notificationId);
    if (notification) {
      notification.is_read = true;
    }
    return notification!;
  },

  // Пометить все как прочитанные
  async markAllAsRead(userId: string): Promise<void> {
    TEST_NOTIFICATIONS.forEach(n => {
      if (n.user_id === userId) {
        n.is_read = true;
      }
    });
  },

  // Получить количество непрочитанных
  async getUnreadCount(userId: string): Promise<number> {
    const userNotifications = TEST_NOTIFICATIONS.filter(n => n.user_id === userId);
    return userNotifications.filter(n => !n.is_read).length;
  }
};