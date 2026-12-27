import {afterEach,expect,test,vi} from 'vitest';
import {cleanup,fireEvent,render,screen,waitFor} from '@testing-library/react';
import {QueryClient,QueryClientProvider} from '@tanstack/react-query';
import {Route} from '../routes/coordenador';
import type {ComponentType,ReactNode} from 'react';

const mock=vi.hoisted(()=>({status:'none',request:vi.fn(async()=> 'pending')}));
vi.mock('@/lib/account',()=>({useAccount:()=>({
  user:{id:'member'},ready:true,admin:false,coordinatorStatus:mock.status,
  checkingCoordinator:false,coordinatorError:false,
})}));
vi.mock('@/lib/coordinator.functions',()=>({requestCoordinator:mock.request}));
vi.mock('@/components/app/activity-materials-assistant',()=>({packs:{
  test:{title:'Perguntas de apoio',description:'Exemplo',items:['Qual seu sonho?']}
}}));
vi.mock('@/lib/catalog',()=>({metadata:()=>({})}));
vi.mock('@/integrations/supabase/client',()=>({supabase:{
  from:()=>({select:()=>({eq:async()=>({data:[],error:null})})})
}}));
vi.mock('@tanstack/react-router',()=>({
  createFileRoute:()=> (options:object)=>({options}),
  Link:({children,to}:{children:ReactNode;to:string})=><a href={to}>{children}</a>,
}));
const Page=Route.options.component as ComponentType;
function mount(){
  const client=new QueryClient({defaultOptions:{queries:{retry:false}}});
  const ui=<QueryClientProvider client={client}><Page/></QueryClientProvider>;
  return render(ui);
}
afterEach(()=>{cleanup();mock.request.mockClear()});
test('um único envio automático e nenhum gabarito enquanto aguarda',async()=>{
  mock.status='none';
  mount();
  await waitFor(()=>expect(mock.request).toHaveBeenCalledTimes(1));
  expect(mock.request).toHaveBeenCalledWith({data:{renew:false}});
  expect(screen.queryByText(/Quiz com respostas/)).toBeNull();
  cleanup();mock.status='pending';mount();
  expect(screen.getByText(/Pedido enviado/)).toBeTruthy();
  expect(mock.request).toHaveBeenCalledTimes(1);
});
test('coordenador vê o gabarito e os recursos, sem painel administrativo',async()=>{
  mock.status='approved';
  mount();
  expect(await screen.findByText(/Quiz com respostas · 600/)).toBeTruthy();
  expect(screen.getAllByText(/✓ Correta/)).toHaveLength(15);
  expect(screen.getByText('Materiais reserva')).toBeTruthy();
  expect(screen.getByText('Assistente de reunião')).toBeTruthy();
  expect(screen.getByText('Brincadeiras')).toBeTruthy();
  expect(document.querySelector('a[href="/admin"]')).toBeNull();
  expect(mock.request).not.toHaveBeenCalled();
});
test('após retirada só reenvia se a pessoa solicitar',async()=>{
  mock.status='revoked';mount();
  expect(mock.request).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText('Solicitar novamente'));
  await waitFor(()=>expect(mock.request).toHaveBeenCalledWith({data:{renew:true}}));
});
