import { supabase } from '../lib/supabase';
import { notificationService } from './notificationService';

export interface Case {
  id: string;
  title: string;
  description: string;
  company: string;
  difficulty: 'Начальный' | 'Средний' | 'Сложный';
  required_skills: string[];
  deadline: string;
  reward: string;
  community_id: string;
  created_by: string;
  created_at: string;
}

export const caseService = {
  // Получить все кейсы
  async getCases(): Promise<Case[]> {
    const { data, error } = await supabase
      .from('cases')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching cases:', error);
      throw error;
    }
    return data || [];
  },

  // Создать кейс
  async createCase(caseData: {
    title: string;
    description: string;
    company: string;
    difficulty: 'Начальный' | 'Средний' | 'Сложный';
    required_skills: string[];
    deadline: string;
    reward: string;
    community_id: string;
    created_by: string;
  }) {
    const { data, error } = await supabase
      .from('cases')
      .insert([caseData])
      .select()
      .single();

    if (error) {
      console.error('Error creating case:', error);
      throw error;
    }

    // Создаем уведомление для создателя
    try {
      await notificationService.createNotification({
        user_id: caseData.created_by,
        title: 'Кейс создан',
        message: `Вы успешно создали кейс "${caseData.title}"`,
        type: 'success',
        related_entity_type: 'case',
        related_entity_id: data.id
      });
    } catch (notifError) {
      console.error('Error creating notification:', notifError);
    }

    return data;
  },

  // Подать заявку на кейс
  async applyForCase(caseId: string, userId: string, caseTitle?: string) {
    const { data, error } = await supabase
      .from('case_applications')
      .insert([
        {
          case_id: caseId,
          user_id: userId,
          status: 'pending'
        }
      ])
      .select()
      .single();

    if (error) {
      console.error('Error applying for case:', error);
      throw error;
    }

    // Создаем уведомление для создателя кейса
    try {
      // Получаем информацию о кейсе чтобы узнать создателя
      const { data: caseData } = await supabase
        .from('cases')
        .select('created_by, title')
        .eq('id', caseId)
        .single();

      if (caseData) {
        await notificationService.createNotification({
          user_id: caseData.created_by,
          title: 'Новая заявка на кейс',
          message: `Пользователь подал заявку на ваш кейс "${caseData.title}"`,
          type: 'info',
          related_entity_type: 'case',
          related_entity_id: caseId
        });

        // Уведомление для подавшего заявку
        await notificationService.createNotification({
          user_id: userId,
          title: 'Заявка подана',
          message: `Вы подали заявку на кейс "${caseData.title}"`,
          type: 'success',
          related_entity_type: 'case',
          related_entity_id: caseId
        });
      }
    } catch (notifError) {
      console.error('Error creating notification:', notifError);
    }

    return data;
  },

  // Получить кейсы сообщества
  async getCommunityCases(communityId: string): Promise<Case[]> {
    const { data, error } = await supabase
      .from('cases')
      .select('*')
      .eq('community_id', communityId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching community cases:', error);
      throw error;
    }
    return data || [];
  },

  // Получить мои заявки
  async getMyApplications(userId: string) {
    const { data, error } = await supabase
      .from('case_applications')
      .select(`
        *,
        cases (*)
      `)
      .eq('user_id', userId);

    if (error) {
      console.error('Error fetching applications:', error);
      throw error;
    }
    return data || [];
  },

  // Получить кейсы созданные пользователем
  async getMyCases(userId: string): Promise<Case[]> {
    const { data, error } = await supabase
      .from('cases')
      .select('*')
      .eq('created_by', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching user cases:', error);
      throw error;
    }
    return data || [];
  },

  // Получить заявки на мои кейсы
  async getApplicationsForMyCases(userId: string) {
    // Сначала получаем ID кейсов пользователя
    const { data: myCases, error: casesError } = await supabase
      .from('cases')
      .select('id')
      .eq('created_by', userId);

    if (casesError) throw casesError;

    if (!myCases || myCases.length === 0) return [];

    const caseIds = myCases.map(caseItem => caseItem.id);

    // Получаем заявки на эти кейсы
    const { data: applications, error: appsError } = await supabase
      .from('case_applications')
      .select(`
        *,
        cases (*),
        users:user_id (*)
      `)
      .in('case_id', caseIds)
      .order('applied_at', { ascending: false });

    if (appsError) throw appsError;
    return applications || [];
  },

  // Обновить статус заявки
  async updateApplicationStatus(applicationId: string, status: 'approved' | 'rejected' | 'pending') {
    const { data, error } = await supabase
      .from('case_applications')
      .update({ status })
      .eq('id', applicationId)
      .select(`
        *,
        cases (*),
        users:user_id (*)
      `)
      .single();

    if (error) {
      console.error('Error updating application status:', error);
      throw error;
    }

    // Создаем уведомление для applicant
    try {
      await notificationService.createNotification({
        user_id: data.user_id,
        title: `Заявка ${status === 'approved' ? 'одобрена' : 'отклонена'}`,
        message: `Ваша заявка на кейс "${data.cases.title}" была ${status === 'approved' ? 'одобрена' : 'отклонена'}`,
        type: status === 'approved' ? 'success' : 'warning',
        related_entity_type: 'case',
        related_entity_id: data.case_id
      });
    } catch (notifError) {
      console.error('Error creating status notification:', notifError);
    }

    return data;
  }
};