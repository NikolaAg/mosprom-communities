import { supabase } from '../lib/supabase';

export interface CaseComment {
  id: string;
  case_id: string;
  user_id: string;
  comment: string;
  created_at: string;
  user?: any; // Будем джойнить данные пользователя
}

export const commentService = {
  // Добавить комментарий к кейсу
  async addComment(caseId: string, userId: string, comment: string): Promise<CaseComment> {
    const { data, error } = await supabase
      .from('case_comments')
      .insert([
        {
          case_id: caseId,
          user_id: userId,
          comment
        }
      ])
      .select(`
        *,
        user:user_id (*)
      `)
      .single();

    if (error) throw error;
    return data;
  },

  // Получить комментарии кейса
  async getCaseComments(caseId: string): Promise<CaseComment[]> {
    const { data, error } = await supabase
      .from('case_comments')
      .select(`
        *,
        user:user_id (*)
      `)
      .eq('case_id', caseId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  // Удалить комментарий
  async deleteComment(commentId: string, userId: string) {
    const { error } = await supabase
      .from('case_comments')
      .delete()
      .eq('id', commentId)
      .eq('user_id', userId);

    if (error) throw error;
  }
};