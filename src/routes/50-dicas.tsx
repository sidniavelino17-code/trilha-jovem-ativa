import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Bookmark, Check, Search, Sparkles } from 'lucide-react';
import { metadata } from '@/lib/catalog';
import { faithTips } from '@/lib/faith-tips';
import { recordMemberActivity } from '@/lib/member-activity';
import { supabase } from '@/integrations/supabase/client';

const READ_KEY = 'trilha-jovem:faith-tips:read:v1';
const SAVED_KEY = 'trilha-jovem:faith-tips:saved:v1';

export const Route = createFileRoute('/50-dicas')({
  head: () => metadata('50 Dicas', 'Reflexões e atitudes práticas para fortalecer a fé.'),
  component: FaithTipsPage,
});

function readIds(key: string): number[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(value) ? value.filter((item): item is number => Number.isInteger(item) && item >= 1 && item <= 50) : [];
  } catch { return []; }
}

function FaithTipsPage() {
  const [ready, setReady] = useState(false);
  const [read, setRead] = useState<number[]>([]);
  const [saved, setSaved] = useState<number[]>([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'saved' | 'unread'>('all');
  const [expanded, setExpanded] = useState<number | null>(null);
  const [todayId, setTodayId] = useState(1);
  const tipOverrides = useQuery({ queryKey: ['faith-tip-overrides'], queryFn: async () => {
    const { data, error } = await supabase.from('faith_tip_overrides').select('tip_id,title,summary,reflection,action,reference');
    if (error) return [];
    return data ?? [];
  }});
  const tips = useMemo(() => faithTips.map(tip => {
    const override = tipOverrides.data?.find(item => item.tip_id === tip.id);
    return override ? { ...tip, ...override, id: tip.id } : tip;
  }), [tipOverrides.data]);

  useEffect(() => {
    setRead(readIds(READ_KEY));
    setSaved(readIds(SAVED_KEY));
    const now = new Date();
    const localDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    setTodayId(Math.floor(localDay / 86400000) % faithTips.length + 1);
    setReady(true);
  }, []);

  function updateIds(key: string, setter: (ids: number[]) => void, current: number[], id: number) {
    const next = current.includes(id) ? current.filter(value => value !== id) : [...current, id].sort((a,b) => a-b);
    setter(next);
    if (key === READ_KEY && !current.includes(id) && next.includes(id)) void recordMemberActivity('tip_read', String(id));
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* Mantém o estado durante esta sessão. */ }
  }

  const todayTip = tips[todayId - 1] ?? faithTips[todayId - 1];
  const visibleTips = useMemo(() => tips.filter(tip => {
    const matches = !query.trim() || `${tip.title} ${tip.summary} ${tip.reference ?? ''}`.toLocaleLowerCase('pt-BR').includes(query.trim().toLocaleLowerCase('pt-BR'));
    return matches && (filter === 'all' || (filter === 'saved' ? saved.includes(tip.id) : !read.includes(tip.id)));
  }), [tips, query, filter, saved, read]);

  return <div className="faith-tips-page">
    <div className="page-heading home-heading">
      <span className="eyebrow">REFLEXÃO E CRESCIMENTO</span>
      <h1>50 Dicas para fortalecer a fé</h1>
      <p>Uma leitura por vez, com reflexão e uma atitude prática para o cotidiano.</p>
    </div>
    <section className="faith-tips-hero">
      <span><Sparkles size={19} /> DICA DO DIA · Nº {todayTip.id}</span>
      <h2>{todayTip.title}</h2>
      <p>{todayTip.summary}</p>
      <button type="button" onClick={() => setExpanded(todayTip.id)}>Ler reflexão <span>→</span></button>
    </section>
    <div className="faith-tips-progress">
      <div><strong>{read.length} de 50</strong><span>dicas lidas</span></div>
      <div className="faith-tips-progress-track"><span style={{ width: `${read.length / 50 * 100}%` }} /></div>
      <small>{Math.round(read.length / 50 * 100)}% concluído</small>
    </div>
    <div className="faith-tips-search"><Search size={18} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar por tema ou dica..." aria-label="Buscar dicas" /></div>
    <div className="faith-tips-filters" role="group" aria-label="Filtrar dicas">
      <button type="button" className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>Todas (50)</button>
      <button type="button" className={filter === 'saved' ? 'active' : ''} onClick={() => setFilter('saved')}><Bookmark size={13} /> Favoritas ({saved.length})</button>
      <button type="button" className={filter === 'unread' ? 'active' : ''} onClick={() => setFilter('unread')}>Não lidas ({50 - read.length})</button>
    </div>
    <div className="faith-tips-list">
      {visibleTips.map(tip => <article className="faith-tip-card" key={tip.id}>
        <button type="button" className="faith-tip-main" onClick={() => setExpanded(expanded === tip.id ? null : tip.id)} aria-expanded={expanded === tip.id}>
          <span className="faith-tip-number">{String(tip.id).padStart(2,'0')}</span>
          <span className="faith-tip-copy"><strong>{tip.title}</strong><small>{tip.summary}</small>{tip.reference && <em>{tip.reference}</em>}</span>
          <span className="faith-tip-chevron">{expanded === tip.id ? '−' : '+'}</span>
        </button>
        {expanded === tip.id && <div className="faith-tip-detail">
          <div><strong>Para refletir</strong><p>{tip.reflection}</p></div>
          <div><strong>Coloque em prática</strong><p>{tip.action}</p></div>
          <div className="faith-tip-actions">
            <button type="button" onClick={() => updateIds(READ_KEY, setRead, read, tip.id)}><Check size={15} /> {read.includes(tip.id) ? 'Marcar como não lida' : 'Marcar como lida'}</button>
            <button type="button" onClick={() => updateIds(SAVED_KEY, setSaved, saved, tip.id)}><Bookmark size={15} /> {saved.includes(tip.id) ? 'Remover favorita' : 'Salvar favorita'}</button>
          </div>
        </div>}
      </article>)}
      {visibleTips.length === 0 && <p className="faith-tips-empty">Nenhuma dica encontrada com esse filtro.</p>}
    </div>
    {!ready && <p className="faith-tips-note">Carregando seu progresso salvo neste aparelho...</p>}
    <p className="faith-tips-note">Conteúdo organizado a partir dos temas do material enviado, com resumos, perguntas e ações em linguagem própria. As referências bíblicas aparecem quando identificadas no material ou no tema.</p>
  </div>;
}
