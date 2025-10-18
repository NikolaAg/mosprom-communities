import { supabase } from '../lib/supabase';

export interface AnalyticsEvent {
  id: string;
  user_id?: string;
  event_type: string;
  entity_type: string;
  entity_id: string;
  created_at: string;
}

export const analyticsService = {
  // Записать событие аналитики
  async trackEvent(event: {
    user_id?: string;
    event_type: string;
    entity_type: string;
    entity_id: string;
  }) {
    const { error } = await supabase
      .from('analytics_events')
      .insert([event]);

    if (error) {
      console.error('Error tracking event:', error);
    }
  },

  // Получить статистику для предприятия
  async getCompanyAnalytics(companyUserId: string) {
    // Статистика по кейсам - исправленный запрос
    const { data: casesStats, error: casesError } = await supabase
      .from('cases')
      .select(`
        *,
        case_applications (*)
      `)
      .eq('created_by', companyUserId);

    if (casesError) throw casesError;

    // Статистика по сообществам
    const { data: communitiesStats, error: communitiesError } = await supabase
      .from('communities')
      .select('*')
      .eq('created_by', companyUserId);

    if (communitiesError) throw communitiesError;

    // Аналитика событий
    const { data: eventsStats, error: eventsError } = await supabase
      .from('analytics_events')
      .select('*')
      .eq('user_id', companyUserId)
      .order('created_at', { ascending: false })
      .limit(100);

    if (eventsError) throw eventsError;

    return {
      cases: {
        total: casesStats?.length || 0,
        withApplications: casesStats?.filter(c => c.case_applications?.length > 0).length || 0,
        applications: casesStats?.reduce((acc, c) => acc + (c.case_applications?.length || 0), 0) || 0
      },
      communities: {
        total: communitiesStats?.length || 0,
        totalMembers: communitiesStats?.reduce((acc, c) => acc + (c.member_count || 0), 0) || 0
      },
      recentEvents: eventsStats || []
    };
  },

  // Получить популярные кейсы - ИСПРАВЛЕННЫЙ ЗАПРОС
  async getPopularCases(limit: number = 5) {
    // Сначала получаем самые просматриваемые entity_id
    const { data: popularEvents, error: eventsError } = await supabase
      .from('analytics_events')
      .select('entity_id')
      .eq('event_type', 'view_case')
      .eq('entity_type', 'case');

    if (eventsError) throw eventsError;

    // Группируем вручную в JavaScript
    const caseCounts = popularEvents?.reduce((acc: any, event) => {
      acc[event.entity_id] = (acc[event.entity_id] || 0) + 1;
      return acc;
    }, {});

    // Сортируем по количеству просмотров
    const sortedCaseIds = Object.entries(caseCounts || {})
      .sort(([,a]: any, [,b]: any) => b - a)
      .slice(0, limit)
      .map(([id]) => id);

    if (sortedCaseIds.length === 0) return [];

    // Получаем данные кейсов
    const { data: cases, error: casesError } = await supabase
      .from('cases')
      .select('id, title, company, difficulty')
      .in('id', sortedCaseIds);

    if (casesError) throw casesError;

    // Собираем результат с количеством просмотров
    return cases?.map(caseItem => ({
      entity_id: caseItem.id,
      cases: caseItem,
      view_count: caseCounts[caseItem.id] || 0
    })) || [];
  },

  // Получить активность пользователя
  async getUserActivity(userId: string, days: number = 7) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const { data, error } = await supabase
      .from('analytics_events')
      .select('*')
      .eq('user_id', userId)
      .gte('created_at', startDate.toISOString())
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }
};