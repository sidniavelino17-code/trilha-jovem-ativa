import { createFileRoute, notFound, Link } from '@tanstack/react-router';
import { categories, searchActivities, metadata } from '@/lib/catalog';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useProgress } from '@/lib/progress';
import { BackLink, ActivityCard } from '@/components/app/shell';
import { useAccount } from '@/lib/account';
export const Route = createFileRoute('/categoria/$slug')({ loader: ({ params }) => { const category = categories.find(c => c.id === params.slug); if (!category) throw notFound(); return category; }, head: ({ loaderData }) => metadata(loaderData?.name ?? 'Categoria não encontrada', loaderData?.description ?? 'Explore as categorias de dinâmicas para jovens.'), notFoundComponent: () => <div className="empty-state"><h1>Categoria não encontrada</h1><Link to="/inicio" className="primary-button">Explorar categorias</Link></div>, errorComponent: () => <div className="empty-state"><h1>Não foi possível abrir a categoria</h1><BackLink/></div>, component: Category });
function Category() {
 const category=Route.useLoaderData(); const {completed}=useProgress(); const {user,ready,allowed}=useAccount();
 const overrides=useQuery({queryKey:['activity-overrides'],queryFn:async()=>{const {data,error}=await supabase.from('activity_overrides').select('activity_id,title,summary,people,duration');if(error)return [];return data??[];}});
 const all=searchActivities('',category.id).map(item=>{const edit=overrides.data?.find(row=>row.activity_id===item.id);return edit?{...item,title:edit.title,summary:edit.summary,people:edit.people,duration:edit.duration}:item;}); const items=user?all.filter(item=>allowed(item)):[];
 const count=items.filter(i=>completed.includes(i.id)).length;
 return <><BackLink/><div className="category-intro"><span className="large-emoji">{category.emoji}</span><span className="eyebrow">DINÂMICAS PARA CONECTAR</span><h1>{category.name}</h1><p>{category.description}</p><span className="category-summary">{items.length} liberadas <span>·</span> {count} concluídas</span></div>
 {!ready?<p className="admin-state">Verificando suas liberações...</p>:!user?<div className="locked-material"><p>Entre na sua conta para ver as dinâmicas liberadas pelo ADM.</p><Link to="/conta" className="primary-button">Entrar ou cadastrar</Link></div>:items.length?<><div className="section-heading"><h2>DINÂMICAS LIBERADAS</h2></div><div className="activity-list">{items.map(item=><ActivityCard item={item} key={item.id}/>)}</div></>:<div className="locked-material"><p>Nenhuma dinâmica desta categoria foi liberada para sua conta ainda.</p><span>Peça ao ADM para liberar os conteúdos que você precisa.</span></div>}
 <div className="gentle-note">✦ <p>Adapte cada atividade ao seu grupo. O mais importante é que todos se sintam acolhidos.</p></div></>;
}
