import { supabase } from '@/integrations/supabase/client';

/** Registra apenas o tipo de participação e a referência do conteúdo, sem armazenar respostas ou dados sensíveis. */
export async function recordMemberActivity(eventType: 'dynamic_completed' | 'quiz_completed' | 'tip_read' | 'daily_challenge_completed' | 'pao_nosso_read', referenceId = '') {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from('member_activity_events').insert({
      user_id: user.id,
      event_type: eventType,
      reference_id: referenceId.slice(0, 120),
    });
  } catch {
    // A participação local continua funcionando mesmo se o registro central estiver indisponível.
  }
}
