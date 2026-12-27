import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { canReadActivity, type Grant } from './access';
import type { ActivitySummary } from './catalog';
import { coordinatorStatus, type CoordinatorStatus } from './coordinator';
const Context = createContext<{ user: User | null; ready: boolean; admin: boolean; coordinator: boolean; coordinatorStatus: CoordinatorStatus; checkingCoordinator:boolean; coordinatorError:boolean; grants: Grant[]; error: string; allowed: (item: ActivitySummary) => boolean }>({ user: null, ready: false, admin: false, coordinator:false, coordinatorStatus:'none', checkingCoordinator:true, coordinatorError:false, grants: [], error: '', allowed: () => false });
export function AccountProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null); const [ready, setReady] = useState(false);
  const router = useRouter(); const qc = useQueryClient();
  useEffect(() => {
    let active = true;
    void supabase.auth.getUser().then(({ data }) => { if (active) { setUser(data.user); setReady(true); } }).catch(() => { if (active) { setUser(null); setReady(true); } });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!['SIGNED_IN', 'SIGNED_OUT', 'USER_UPDATED'].includes(event)) return;
      setUser(session?.user ?? null); setReady(true);
      if (event === 'SIGNED_OUT') { qc.clear(); } else { void qc.invalidateQueries(); }
      void router.invalidate();
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, [qc, router]);
  const access = useQuery({ queryKey: ['account-access', user?.id], enabled: !!user, staleTime: 0, queryFn: async () => {
    if (!user) return { admin: false, grants: [] as Grant[] };
    const [role, grants] = await Promise.all([supabase.rpc('has_role', { _user_id: user.id, _role: 'admin' }), supabase.from('material_access').select('scope,material_id').eq('user_id', user.id)]);
    if (role.error || grants.error) throw new Error('Não foi possível conferir suas liberações. Reabra a página para tentar novamente.');
    return { admin: role.data === true, grants: grants.data ?? [] };
  }});
  const admin = !!user && access.data?.admin === true; const grants = user ? access.data?.grants ?? [] : [];
  const membership = useQuery({
    queryKey:['coordinator',user?.id],enabled:!!user&&!admin,retry:1,
    refetchInterval:20000,refetchOnWindowFocus:'always',staleTime:0,
    queryFn:async()=>{
      const {data,error}=await supabase.auth.getUser();
      if(error||!data.user||data.user.id!==user?.id)throw new Error('Sessão inválida.');
      return coordinatorStatus(data.user.app_metadata);
    }
  });
  const status=membership.isSuccess?membership.data:'none';
  const coordinator=!!user && status==='approved';
  return <Context.Provider value={{ user, ready: ready && (!user || !access.isPending), admin, coordinator, coordinatorStatus:status, checkingCoordinator:!!user&&!admin&&membership.isPending, coordinatorError:membership.isError, grants, error: access.error?.message ?? '', allowed: item => !!user && (coordinator || canReadActivity(admin, grants, item)) }}>{children}</Context.Provider>;
}
export function useAccount() { return useContext(Context); }
