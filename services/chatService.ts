import { supabase } from '../lib/supabase';

export interface Chat {
  id: string;
  user1_id: string;
  user2_id: string;
  last_message?: string;
  last_message_at: string;
  created_at: string;
  other_user?: any;
}

export interface ChatMessage {
  id: string;
  chat_id: string;
  sender_id: string;
  message: string;
  is_read: boolean;
  created_at: string;
  sender?: any;
}

export const chatService = {
  // Получить или создать чат с пользователем
  async getOrCreateChat(currentUserId: string, otherUserId: string): Promise<Chat> {
    // Ищем существующий чат - ИСПРАВЛЕННЫЙ ЗАПРОС
    const { data: existingChat, error: findError } = await supabase
      .from('chats')
      .select('*')
      .or(`and(user1_id.eq.${currentUserId},user2_id.eq.${otherUserId}),and(user1_id.eq.${otherUserId},user2_id.eq.${currentUserId})`)
      .single();

    if (!findError && existingChat) {
      return existingChat;
    }

    // Создаем новый чат
    const { data: newChat, error: createError } = await supabase
      .from('chats')
      .insert([
        {
          user1_id: currentUserId,
          user2_id: otherUserId
        }
      ])
      .select(`
        *,
        user1:user1_id (*),
        user2:user2_id (*)
      `)
      .single();

    if (createError) throw createError;
    return newChat;
  },

  // Получить чаты пользователя
  async getUserChats(userId: string): Promise<Chat[]> {
    const { data, error } = await supabase
      .from('chats')
      .select(`
        *,
        user1:user1_id (*),
        user2:user2_id (*)
      `)
      .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)
      .order('last_message_at', { ascending: false });

    if (error) throw error;
    
    // Добавляем информацию о другом пользователе
    return (data || []).map(chat => ({
      ...chat,
      other_user: chat.user1_id === userId ? chat.user2 : chat.user1
    }));
  },

  // Отправить сообщение
  async sendMessage(chatId: string, senderId: string, message: string): Promise<ChatMessage> {
    const { data, error } = await supabase
      .from('chat_messages')
      .insert([
        {
          chat_id: chatId,
          sender_id: senderId,
          message
        }
      ])
      .select(`
        *,
        sender:sender_id (*)
      `)
      .single();

    if (error) throw error;

    // Обновляем последнее сообщение в чате
    await supabase
      .from('chats')
      .update({
        last_message: message,
        last_message_at: new Date().toISOString()
      })
      .eq('id', chatId);

    return data;
  },

  // Получить сообщения чата
  async getChatMessages(chatId: string): Promise<ChatMessage[]> {
    const { data, error } = await supabase
      .from('chat_messages')
      .select(`
        *,
        sender:sender_id (*)
      `)
      .eq('chat_id', chatId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  // Пометить сообщения как прочитанные
  async markMessagesAsRead(chatId: string, userId: string) {
    const { error } = await supabase
      .from('chat_messages')
      .update({ is_read: true })
      .eq('chat_id', chatId)
      .neq('sender_id', userId)
      .eq('is_read', false);

    if (error) throw error;
  },

  // Получить количество непрочитанных сообщений - ИСПРАВЛЕННЫЙ ЗАПРОС
  async getUnreadMessagesCount(userId: string): Promise<number> {
    // Сначала получаем ID чатов пользователя
    const { data: userChats, error: chatsError } = await supabase
      .from('chats')
      .select('id')
      .or(`user1_id.eq.${userId},user2_id.eq.${userId}`);

    if (chatsError) throw chatsError;

    if (!userChats || userChats.length === 0) return 0;

    const chatIds = userChats.map(chat => chat.id);

    // Теперь получаем количество непрочитанных сообщений
    const { count, error } = await supabase
      .from('chat_messages')
      .select('*', { count: 'exact', head: true })
      .in('chat_id', chatIds)
      .neq('sender_id', userId)
      .eq('is_read', false);

    if (error) throw error;
    return count || 0;
  }
};