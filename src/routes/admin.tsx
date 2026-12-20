import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ShieldCheck, Save, Users } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from '@/lib/account';
import { activities, categories, metadata } from '@/lib/catalog';
import { savePermissions } from '@/lib/access.functions';

export const Route = createFileRoute('/admin')({ head: () => metadata('Painel do ADM', 'Gerencie o acesso dos membros e as dinâmicas liberadas.'), component: AdminPage });

type Member = { id: string; name: string; email: string; created_at: string };
function AdminPage() {
  const { user, ready, admin } = useAccount();
  const qc = useQueryClient();
  const [memberId, setMemberId] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '');
  const [selected, setSelected] = useState<string[]>([]);
  const [notice, setNotice] = useState('');
  const members = useQuery({ queryKey: ['admin-members'], enabled: admin, queryFn: async () => {
    const { data, error } = await supabase.from('profiles').select('id,name,email,created_at').order('created_at', { ascending: false });
    if (error) throw error;
    return (data ?? []) as Member[];
  }});
  const grants = useQuery({ queryKey: ['admin-grants', memberId], enabled: admin && !!memberId, queryFn: async () => {
    const { data, error } = await supabase.from('material_access').select('scope,material_id').eq('user_id', memberId);
    if (error) throw error;
    return data ?? [];
  }});
  useEffect(() => {
    if (members.data?.length && !memberId) setMemberId(members.data[0].id);
  }, [members.data, memberId]);
  useEffect(() => {
    if (grants.data) setSelected([...new Set(grants.data.flatMap(g => g.scope === 'all' && g.material_id === '*' ? activities.map(a => a.id) : g.scope === 'category' ? activities.filter(a => a.category === g.material_id).map(a => a.id) : g.scope === 'activity' ? [g.material_id] : []))]);
  }, [grants.data]);
  const currentCategory = useMemo(() => activities.filter(a => a.category === categoryId), [categoryId]);
  const categorySelected = currentCategory.length > 0 && currentCategory.every(a => selected.includes(a.id));
  function toggleCategory() {
    const ids = currentCategory.map(a => a.id);
    setSelected(old => categorySelected ? old.filter(id => !ids.includes(id)) : [...new Set([...old, ...ids])]);
  }
  function toggleActivity(id: string) { setSelected(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]); }
  const save = useMutation({ mutationFn: () => savePermissions({ data: { userId: memberId, ids: selected } }), onSuccess: async () => {
    setNotice('Permissões atualizadas com sucesso.');
    await qc.invalidateQueries({ queryKey: ['admin-grants', memberId] });
    await qc.invalidateQueries({ queryKey: ['account-access'] });
  }, onError: () => setNotice('Não foi possível salvar. Confira sua conexão e tente novamente.') });
  if (!ready) return <div className="admin-state">Verificando acesso...</div>;
  if (!user) return <div className="admin-state"><ShieldCheck size={30}/><h1>Área do ADM</h1><p>Entre na sua conta para continuar.</p><Link className="primary-button" to="/conta">Entrar</Link></div>;
  if (!admin) return <div className="admin-state"><ShieldCheck size={30}/><h1>Acesso restrito</h1><p>Esta área está disponível somente para o administrador.</p><Link className="secondary-button" to="/inicio">Voltar ao início</Link></div>;
  return <section className="admin-page">
    <Link to="/conta" className="back-link"><ArrowLeft size={15}/> Minha conta</Link>
    <span className="eyebrow">GESTÃO DE ACESSO</span><h1>Painel do ADM</h1>
    <p className="account-muted">Escolha um membro e marque as dinâmicas que ele poderá abrir. As alterações substituem as liberações anteriores.</p>
    <div className="admin-summary"><Users size={18}/><strong>{members.data?.length ?? 0}</strong><span>membros cadastrados</span></div>
    {members.isLoading ? <p className="admin-state">Carregando membros...</p> : members.error ? <p className="account-error">Não foi possível carregar os membros.</p> : !members.data?.length ? <p className="admin-state">Ainda não há membros cadastrados.</p> : <>
      <label className="admin-label" htmlFor="member-select">Membro</label>
      <select id="member-select" value={memberId} onChange={e => { setMemberId(e.target.value); setNotice(''); }} className="admin-select">
        {members.data.map(m => <option key={m.id} value={m.id}>{m.name || 'Sem nome'} — {m.email}</option>)}
      </select>
      <div className="admin-selection-head"><div><strong>Dinâmicas liberadas</strong><span>{selected.length} de {activities.length} selecionadas</span></div><button type="button" className="text-action" onClick={() => setSelected([])}>Limpar tudo</button></div>
      <label className="admin-label" htmlFor="category-select">Categoria</label>
      <select id="category-select" value={categoryId} onChange={e => setCategoryId(e.target.value)} className="admin-select">
        {categories.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>)}
      </select>
      <label className="admin-category-toggle"><input type="checkbox" checked={categorySelected} onChange={toggleCategory}/> <span><strong>Selecionar toda esta categoria</strong><small>{currentCategory.length} dinâmicas</small></span></label>
      <div className="admin-activity-list">
        {currentCategory.map(a => <label className="admin-activity" key={a.id}><input type="checkbox" checked={selected.includes(a.id)} onChange={() => toggleActivity(a.id)}/><span>{a.title}</span></label>)}
      </div>
      <button className="primary-button admin-save" disabled={save.isPending || grants.isLoading} onClick={() => { setNotice(''); save.mutate(); }}><Save size={17}/>{save.isPending ? 'Salvando...' : 'Salvar liberações'}</button>
      {notice && <p className={save.isError ? 'account-error' : 'account-success'} role="status">{notice}</p>}
    </>}
  </section>;
}
