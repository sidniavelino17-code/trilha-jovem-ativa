import { beforeEach, expect, test, vi } from 'vitest';
import { coordinatorStatus, decision, requestTransition } from '../lib/coordinator';
const state=vi.hoisted(()=>({meta:new Map<string,Record<string,unknown>>(),role:false}));
vi.mock('@tanstack/react-start',()=>({
  createServerFn:()=>({
    middleware(){return this},
    inputValidator(){return this},
    validator(){return this},
    handler:(fn:unknown)=>fn
  })
}));
vi.mock('@tanstack/react-start/server',()=>({setResponseHeader:vi.fn()}));
vi.mock('@/integrations/supabase/auth-middleware',()=>({requireSupabaseAuth:{}}));
vi.mock('@/integrations/supabase/client.server',()=>({supabaseAdmin:{auth:{admin:{
  async getUserById(id:string){return {data:{user:{app_metadata:state.meta.get(id)}}}},
  async updateUserById(id:string,patch:{app_metadata:Record<string,unknown>}){
    state.meta.set(id,{...state.meta.get(id),...patch.app_metadata});
    return {data:{user:{app_metadata:state.meta.get(id)}}};
  },
  async listUsers({page}:{page:number}){
    const users=Array.from(state.meta.entries()).slice((page-1)*200,page*200).map(([id,app_metadata])=>({
      id,email:id+'@example.org',email_confirmed_at:'yes',app_metadata,user_metadata:{name:id},unsafe:'never'
    }));
    return {data:{users}};
  }
}}}}));
import { requestCoordinator,decideCoordinator,readCoordinators,pendingCoordinatorCount } from '../lib/coordinator.functions';
import { readMaterial } from '../lib/access.functions';

const context={userId:'member',supabase:{
  rpc:async()=>({data:state.role,error:null}),
  from:()=>({select:()=>({eq:async()=>({data:[],error:null})})})
}};
const request=(renew=false)=>requestCoordinator({context,data:{renew}} as never);
const change=(approve:boolean)=>decideCoordinator({context:{...context,userId:'boss'},data:{approve,id:'member'}} as never);
const list=()=>readCoordinators({context} as never);
beforeEach(()=>{state.meta.clear();state.role=false});
test('pedido idempotente, liberação persistente e retirada sem novo pedido automático',async()=>{
  expect(await request()).toBe('pending');
  expect(await request()).toBe('pending');
  await expect(change(true)).rejects.toThrow();
  state.role=true;
  await change(true);
  state.role=false;
  expect(await request(true)).toBe('approved');
  await expect(change(false)).rejects.toThrow();
  await expect(list()).rejects.toThrow();
  state.role=true;
  await change(false);
  state.role=false;
  expect(await request()).toBe('revoked');
  expect(await request(true)).toBe('pending');
});
test('controle exclusivo do ADM e estados desconhecidos não concedem acesso',()=>{
  expect(()=>decision(false,true)).toThrow();
  expect(coordinatorStatus({admin:true,role:'admin'})).toBe('none');
  expect(requestTransition('revoked',false)).toBe('revoked');
});
test('o painel pagina as contas e limita a resposta aos campos da lista',async()=>{
  state.role=true;
  for(let i=0;i<403;i++)state.meta.set(String(i),{trilha_coordenador:'approved'});
  const rows=await list();
  expect(rows).toHaveLength(403);
  expect(Object.keys(rows[0]).sort()).toEqual(['email','id','name','status']);
});
test('o servidor verifica a liberação a cada leitura de brincadeira',async()=>{
  const read=()=>readMaterial({context,data:{id:'teia-de-conexao'}} as never);
  expect(await read()).toBeNull();
  state.meta.set('member',{trilha_coordenador:'approved'});
  expect((await read())?.id).toBe('teia-de-conexao');
  state.meta.set('member',{trilha_coordenador:'revoked'});
  expect(await read()).toBeNull();
});

test('aviso no início só informa ao ADM o total pendente de outras contas',async()=>{
  const count=()=>pendingCoordinatorCount({context} as never);
  await expect(count()).rejects.toThrow();
  state.role=true;
  for(const [id,status] of Object.entries({member:'pending',a:'approved',b:'revoked',c:'pending',d:'pending'})){
    state.meta.set(id,{trilha_coordenador:status});
  }
  expect(await count()).toBe(2);
});
test('o servidor usa somente a conta autenticada para registrar pedidos',async()=>{
  await requestCoordinator({context,data:{renew:true,id:'boss',approve:true}} as never);
  expect(state.meta.has('boss')).toBe(false);
  expect(state.meta.get('member')).toEqual({trilha_coordenador:'pending'});
});
