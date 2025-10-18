import { supabase } from '../lib/supabase';
import { notificationService } from './notificationService';

export interface Community {
  id: string;
  name: string;
  description: string;
  company_name: string;
  tags: string[];
  member_count: number;
  created_by: string;
  created_at: string;
}

export const communityService = {
  // Получить все сообщества
  async getCommunities(): Promise<Community[]> {
    const { data, error } = await supabase
      .from('communities')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching communities:', error);
      throw error;
    }
    return data || [];
  },

  // Создать сообщество
  async createCommunity(community: {
    name: string;
    description: string;
    company_name: string;
    tags: string[];
    created_by: string;
  }) {
    const { data, error } = await supabase
      .from('communities')
      .insert([community])
      .select()
      .single();

    if (error) {
      console.error('Error creating community:', error);
      throw error;
    }

    // Создаем уведомление для создателя
    try {
      await notificationService.createNotification({
        user_id: community.created_by,
        title: 'Сообщество создано',
        message: `Вы успешно создали сообщество "${community.name}"`,
        type: 'success',
        related_entity_type: 'community',
        related_entity_id: data.id
      });
    } catch (notifError) {
      console.error('Error creating notification:', notifError);
    }

    return data;
  },

  // Получить сообщества пользователя
  async getUserCommunities(userId: string): Promise<Community[]> {
    const { data, error } = await supabase
      .from('communities')
      .select('*')
      .eq('created_by', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching user communities:', error);
      throw error;
    }
    return data || [];
  },

  // Присоединиться к сообществу
  async joinCommunity(communityId: string, userId: string) {
    // Здесь можно добавить логику участников
    console.log(`User ${userId} joined community ${communityId}`);
    
    // Создаем уведомление для создателя сообщества
    try {
      // Получаем информацию о сообществе
      const { data: community } = await supabase
        .from('communities')
        .select('name, created_by')
        .eq('id', communityId)
        .single();

      if (community) {
        await notificationService.createNotification({
          user_id: community.created_by,
          title: 'Новый участник',
          message: `Новый пользователь присоединился к вашему сообществу "${community.name}"`,
          type: 'info',
          related_entity_type: 'community',
          related_entity_id: communityId
        });

        // Уведомление для присоединившегося
        await notificationService.createNotification({
          user_id: userId,
          title: 'Вы присоединились к сообществу',
          message: `Вы успешно присоединились к сообществу "${community.name}"`,
          type: 'success',
          related_entity_type: 'community',
          related_entity_id: communityId
        });
      }
    } catch (notifError) {
      console.error('Error creating join notification:', notifError);
    }

    return { success: true };
  },

  // Получить сообщество по ID
  async getCommunityById(id: string): Promise<Community | null> {
    const { data, error } = await supabase
      .from('communities')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching community by id:', error);
      return null;
    }
    return data;
  },

  // Обновить сообщество
  async updateCommunity(communityId: string, updates: {
    name?: string;
    description?: string;
    tags?: string[];
  }) {
    const { data, error } = await supabase
      .from('communities')
      .update(updates)
      .eq('id', communityId)
      .select()
      .single();

    if (error) {
      console.error('Error updating community:', error);
      throw error;
    }

    return data;
  },

  // Увеличить счетчик участников
  async incrementMemberCount(communityId: string) {
    const { data, error } = await supabase
      .from('communities')
      .select('member_count')
      .eq('id', communityId)
      .single();

    if (error) throw error;

    const { data: updatedData, error: updateError } = await supabase
      .from('communities')
      .update({ member_count: (data.member_count || 0) + 1 })
      .eq('id', communityId)
      .select()
      .single();

    if (updateError) throw updateError;
    return updatedData;
  },

  // Получить популярные сообщества (по количеству участников)
  async getPopularCommunities(limit: number = 5): Promise<Community[]> {
    const { data, error } = await supabase
      .from('communities')
      .select('*')
      .order('member_count', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching popular communities:', error);
      throw error;
    }
    return data || [];
  },

  // Поиск сообществ по тегам
  async searchCommunitiesByTags(tags: string[]): Promise<Community[]> {
    const { data, error } = await supabase
      .from('communities')
      .select('*')
      .contains('tags', tags)
      .order('member_count', { ascending: false });

    if (error) {
      console.error('Error searching communities by tags:', error);
      throw error;
    }
    return data || [];
  }
};