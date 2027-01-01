import { createServerFn } from '@tanstack/react-start';
import { setResponseHeader } from '@tanstack/react-start/server';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { decision, requestTransition } from './coordinator';

export const requestCoordinator = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
  .validator(z.object({renew:z.boolean()}).strict())
  .handler(async ({data,context})=>{
    setResponseHeader('Cache-Control','private, no-store');
    const {lookupCoordinator,saveCoordinator}=await import('./coordinator.server');
    const current=await lookupCoordinator(context.userId);
    const next=requestTransition(current,data.renew);
    if(next!=='pending'||current===next)return current;
    return saveCoordinator(context.userId,'pending');
  });

export const readCoordinators = createServerFn({method:'GET'}).middleware([requireSupabaseAuth])
  .handler(async ({context})=>{
    setResponseHeader('Cache-Control','private, no-store');
    const role=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
    if(role.error||role.data!==true)throw new Error('Somente o ADM pode ver as solicitações.');
    const {coordinatorDirectory}=await import('./coordinator.server');
    return coordinatorDirectory();
  });

export const decideCoordinator = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
  .validator(z.object({id:z.uuid(),approve:z.boolean()}).strict())
  .handler(async ({context,data})=>{
    setResponseHeader('Cache-Control','private, no-store');
    const role=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
    const next=decision(!role.error&&role.data===true,data.approve);
    if(context.userId===data.id)throw new Error('O ADM já tem acesso.');
    const {saveCoordinator}=await import('./coordinator.server');
    return saveCoordinator(data.id,next);
  });

// The home page receives a number only, never the directory or members' e-mails.
export const pendingCoordinatorCount = createServerFn({method:'GET'}).middleware([requireSupabaseAuth])
  .handler(async ({context})=>{
    setResponseHeader('Cache-Control','private, no-store');
    const role=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
    if(role.error||role.data!==true)throw new Error('Somente o ADM pode consultar os pedidos.');
    const {coordinatorDirectory}=await import('./coordinator.server');
    const entries=await coordinatorDirectory();
    return entries.filter(row=>row.id!==context.userId && (row.status==='pending'||row.status==='none')).length;
  });
