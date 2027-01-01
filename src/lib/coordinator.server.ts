import { supabaseAdmin } from '@/integrations/supabase/client.server';
import { coordinatorStatus, type CoordinatorRow, type CoordinatorStatus } from './coordinator';

export async function lookupCoordinator(id:string) {
  const { data, error } = await supabaseAdmin.auth.admin.getUserById(id);
  if (error || !data.user) throw new Error('Não foi possível verificar a conta.');
  return coordinatorStatus(data.user.app_metadata);
}

export async function saveCoordinator(id:string, status:CoordinatorStatus) {
  const {data,error} = await supabaseAdmin.auth.admin.updateUserById(id, {
    app_metadata: { trilha_coordenador: status },
  });
  if (error || coordinatorStatus(data.user?.app_metadata)!==status) throw new Error('Não foi possível salvar a autorização.');
  return status;
}

// Called only after the server confirms the administrator role. Return no tokens or metadata.
export async function coordinatorDirectory() {
  const dates = new Map<string,string>();
  const rows = new Map<string,CoordinatorRow>();
  for (let page=1; ;page++) {
    const {data,error} = await supabaseAdmin.auth.admin.listUsers({page,perPage:200});
    if(error) throw new Error('Não foi possível listar os pedidos.');
    for (const u of data.users) {
      if (!u.email_confirmed_at) continue;
      const name = u.user_metadata?.name;
      dates.set(u.id,u.created_at);
      rows.set(u.id,{id:u.id,email:u.email??'',name:typeof name==='string'?name.slice(0,100):'',status:coordinatorStatus(u.app_metadata)});
    }
    if(!data.nextPage && data.users.length<200) break;
  }
  return [...rows.values()].sort((a,b)=>Date.parse(dates.get(b.id)!) - Date.parse(dates.get(a.id)!));
}
