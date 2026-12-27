import { createServerFn } from '@tanstack/react-start';
import { setResponseHeader } from '@tanstack/react-start/server';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { activities } from './catalog';
import { canReadActivity } from './access';
export const readMaterial = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ id: z.string() })).handler(async ({ data, context }) => {
  setResponseHeader('Cache-Control', 'private, no-store');
  const summary = activities.find(a => a.id === data.id);
  if (!summary) throw new Error('Dinâmica não encontrada.');
  const [role, grants] = await Promise.all([
    context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' }),
    context.supabase.from('material_access').select('scope,material_id').eq('user_id', context.userId),
  ]);
  if (role.error || grants.error) throw new Error('Não foi possível conferir a liberação.');
  if (!canReadActivity(role.data === true, grants.data ?? [], summary)) {
    const {lookupCoordinator}=await import('./coordinator.server');
    if(await lookupCoordinator(context.userId)!=='approved') return null;
  }
  const content = await import('./catalog-content.server');
  return content.activities.find(a => a.id === data.id) ?? null;
});
export const savePermissions = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ userId: z.uuid(), ids: z.array(z.string()).max(600) })).handler(async ({ data, context }) => {
  const role = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (role.error || role.data !== true) throw new Error('Somente o ADM pode alterar permissões.');
  if (data.ids.some(id => !activities.some(a => a.id === id))) throw new Error('Material inválido.');
  const result = await context.supabase.rpc('replace_material_access', { target_user: data.userId, activity_ids: [...new Set(data.ids)] });
  if (result.error) throw new Error('Não foi possível salvar as permissões. Tente novamente.');
  return { saved: true };
});
