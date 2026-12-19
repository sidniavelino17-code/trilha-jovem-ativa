import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { Check, Users, Clock, Target, Package, ListOrdered, Lightbulb, Share2 } from 'lucide-react';
import { useState } from 'react';
import { activities, categories, metadata } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { BackLink } from '@/components/app/shell';
export const Route = createFileRoute('/dinamica/$slug')({ loader: ({ params }) => { const item = activities.find(a => a.id === params.slug); if (!item) throw notFound(); return item; }, head: ({ loaderData }) => metadata(loaderData?.title ?? 'Dinâmica não encontrada', loaderData?.summary ?? 'Atividades para cultos de jovens.'), notFoundComponent: () => <div className="empty-state"><h1>Dinâmica não encontrada</h1><p>Esse endereço não está no nosso acervo.</p><Link to="/inicio" className="primary-button">Voltar ao início</Link></div>, errorComponent: () => <div className="empty-state"><h1>Não foi possível abrir a dinâmica</h1><BackLink /></div>, component: Detail });
function Detail() {
 const item = Route.useLoaderData(); const category = categories.find(c => c.id === item.category); const { completed, toggle, ready } = useProgress(); const done = completed.includes(item.id); const [shareMessage, setShareMessage] = useState('');
 async function share() { try { await navigator.clipboard.writeText(window.location.href); setShareMessage('Link copiado! Compartilhe com seu grupo.'); } catch { setShareMessage('Copie o endereço desta página para compartilhar.'); } }
 return <><BackLink category={item.category} /><div className="detail-heading"><span className="category-pill">{category?.emoji} {category?.name}</span><h1>{item.title}</h1><p>{item.summary}</p><div className="detail-meta"><span><Users size={16} aria-hidden="true" />{item.people}</span><span><Clock size={16} aria-hidden="true" />{item.duration}</span></div></div>
 <section className="detail-section"><h2><Target size={19} aria-hidden="true" />Objetivo</h2><p>{item.objective}</p></section>
 <section className="detail-section"><h2><Package size={19} aria-hidden="true" />Materiais necessários</h2><p>{item.materials}</p><div className="free-option"><strong>🌱 Opção sem custo</strong><p>{item.free}</p></div></section>
 <section className="detail-section"><h2><ListOrdered size={19} aria-hidden="true" />Como realizar</h2><ol className="steps">{item.steps.map((step, index) => <li key={step}><span className="step-number" aria-hidden="true">{index + 1}</span><p>{step}</p></li>)}</ol></section>
 <section className="leader-tip"><h2><Lightbulb size={19} aria-hidden="true" />Dica para o líder</h2><p>{item.tip}</p></section>
 <button className={`primary-button complete-button ${done ? 'is-complete' : ''}`} disabled={!ready} aria-pressed={done} onClick={() => toggle(item.id)}><Check size={19} aria-hidden="true" />{done ? 'Concluída · desmarcar' : 'Marcar como concluída'}</button><p className="save-caption" role="status">{done ? 'Dinâmica concluída. Seu progresso foi atualizado.' : 'Depois de realizar, marque e acompanhe sua jornada.'}</p><button className="share-button" onClick={share}><Share2 size={16} aria-hidden="true" />Copiar link da dinâmica</button>{shareMessage && <p className="save-caption" role="status">{shareMessage}</p>}</>;
}
