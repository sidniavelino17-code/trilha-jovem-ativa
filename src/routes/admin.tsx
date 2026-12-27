import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ShieldCheck, Save, Users, LayoutDashboard, ChartNoAxesCombined, LibraryBig, Megaphone, Shield, ClipboardList, ChevronRight, LockKeyhole, BookOpenCheck, Send, Trash2, Search, ExternalLink, Plus, Pencil, Power, Gamepad2, Sparkles } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from '@/lib/account';
import { activities, categories, metadata } from '@/lib/catalog';
import { readMaterial, savePermissions } from '@/lib/access.functions';
import { questionBank, TOTAL_QUESTIONS } from '@/lib/quiz-questions';
import { faithTips } from '@/lib/faith-tips';
import { dailyChallenges } from '@/lib/daily-challenge';
import { dailyMeditations } from '@/lib/pao-nosso-content';
import { CoordinatorPanel } from '@/components/admin/coordinator-panel';
import { CardDuelGame } from '@/components/admin/card-duel-game';

export const Route = createFileRoute('/admin')({ head: () => metadata('Central ADM', 'Central de administração do Trilha Jovem Ativa.'), component: AdminPage });

type Member = { id: string; name: string; email: string; created_at: string };
type Section = 'overview' | 'members' | 'reports' | 'notices' | 'content' | 'security' | 'game' | 'meeting-assistant';
type ContentFilter = 'all' | 'activity' | 'quiz' | 'tip' | 'challenge' | 'meditation';
type AdminContentItem = { id: string; kind: 'Dinâmica' | 'Pergunta' | 'Dica' | 'Desafio' | 'Meditação'; title: string; description: string; detail: string };
type ChallengeDraft = { challenge_id: number; title: string; theme: string; verse: string; reflection: string; action: string; prayer: string };
type TipDraft = { tip_id: number; title: string; summary: string; reflection: string; action: string; reference: string };
type QuizDraft = { question: string; options: [string, string, string, string]; answer: number; category: 'Conhecimentos gerais' | 'Bíblia' | 'Pegadinhas'; difficulty: 'Fácil' | 'Médio' | 'Difícil'; explanation: string; reference: string; reflection: string };
const emptyQuizDraft: QuizDraft = { question: '', options: ['', '', '', ''], answer: 0, category: 'Conhecimentos gerais', difficulty: 'Fácil', explanation: '', reference: '', reflection: '' };
const modules = [
  { id: 'members', title: 'Membros', description: 'Contas, acessos e permissões', icon: Users, ready: true },
  { id: 'reports', title: 'Relatórios', description: 'Cadastros e participação dos membros', icon: ChartNoAxesCombined, ready: true },
  { id: 'content', title: 'Central de conteúdos', description: 'Consulte e organize os materiais do aplicativo', icon: LibraryBig, ready: true },
  { id: 'notices', title: 'Comunicados', description: 'Avisos para os participantes', icon: Megaphone, ready: true },
  { id: 'security', title: 'Segurança', description: 'Histórico de alterações e proteção administrativa', icon: Shield, ready: true },
  { id: 'game', title: 'Estúdio de Jogos', description: 'Duelo de cartas, monstros, magias e armadilhas', icon: Gamepad2, ready: true },
  { id: 'overview', title: 'Visão geral', description: 'Resumo da plataforma', icon: LayoutDashboard, ready: true },
] as const;

function AdminPage() {
  const { user, ready, admin } = useAccount();
  const qc = useQueryClient();
  const [section, setSection] = useState<Section>('overview');
  const [memberId, setMemberId] = useState('');
  const [memberSearch, setMemberSearch] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '');
  const [selected, setSelected] = useState<string[]>([]);
  const [notice, setNotice] = useState('');
  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementBody, setAnnouncementBody] = useState('');
  const [contentSearch, setContentSearch] = useState('');
  const [contentFilter, setContentFilter] = useState<ContentFilter>('all');
  const [activityDraftId, setActivityDraftId] = useState(activities[0]?.id ?? '');
  const [activityDraft, setActivityDraft] = useState({ title: activities[0]?.title ?? '', summary: activities[0]?.summary ?? '', people: activities[0]?.people ?? '', duration: activities[0]?.duration ?? '', objective: '', materials: '', free: '', steps: '', tip: '' });
  const [quizEditorOpen, setQuizEditorOpen] = useState(false);
  const [quizEditingId, setQuizEditingId] = useState<string | null>(null);
  const [quizDraft, setQuizDraft] = useState<QuizDraft>(emptyQuizDraft);
  const [tipDraft, setTipDraft] = useState<TipDraft>({ tip_id: 1, title: '', summary: '', reflection: '', action: '', reference: '' });
  const [challengeDraft, setChallengeDraft] = useState<ChallengeDraft>({ challenge_id: 1, ...dailyChallenges[0] });
  const members = useQuery({ queryKey: ['admin-members'], enabled: admin, queryFn: async () => {
    const { data, error } = await supabase.from('profiles').select('id,name,email,created_at').order('created_at', { ascending: false });
    if (error) throw error;
    return (data ?? []) as Member[];
  }});
  const activityEvents = useQuery({ queryKey: ['admin-activity-events'], enabled: admin, queryFn: async () => {
    const since = new Date(); since.setDate(since.getDate() - 30);
    const { data, error } = await supabase.from('member_activity_events').select('user_id,event_type,created_at').gte('created_at', since.toISOString()).order('created_at', { ascending: false }).limit(5000);
    if (error) return { events: [], available: false };
    return { events: data ?? [], available: true };
  }});
  const activityOriginal = useQuery({ queryKey: ['admin-activity-detail', activityDraftId], enabled: admin && !!activityDraftId, queryFn: () => readMaterial({ data: { id: activityDraftId } }) });
  const activityOverrides = useQuery({ queryKey: ['admin-activity-overrides'], enabled: admin, queryFn: async () => {
    const { data, error } = await supabase.from('activity_overrides').select('activity_id,title,summary,people,duration,objective,materials,free,steps,tip,updated_at').order('activity_id');
    if (error) throw error;
    return data ?? [];
  }});
  const challengeOverrides = useQuery({ queryKey: ['admin-challenge-overrides'], enabled: admin, queryFn: async () => {
    const { data, error } = await supabase.from('daily_challenge_overrides').select('challenge_id,title,theme,verse,reflection,action,prayer,updated_at').order('challenge_id');
    if (error) throw error;
    return data ?? [];
  }});
  const tipOverrides = useQuery({ queryKey: ['admin-tip-overrides'], enabled: admin, queryFn: async () => {
    const { data, error } = await supabase.from('faith_tip_overrides').select('tip_id,title,summary,reflection,action,reference,updated_at').order('tip_id');
    if (error) throw error;
    return data ?? [];
  }});
  const customQuizQuestions = useQuery({ queryKey: ['admin-custom-quiz'], enabled: admin, queryFn: async () => {
    const { data, error } = await supabase.from('admin_quiz_questions').select('id,question,options,answer,category,difficulty,reference,explanation,reflection,active,created_at').order('created_at', { ascending: false });
    if (error) throw error;
    return data ?? [];
  }});
  const announcements = useQuery({ queryKey: ['admin-announcements'], enabled: admin, queryFn: async () => {
    const { data, error } = await supabase.from('announcements').select('id,title,body,published,created_at').order('created_at', { ascending: false }).limit(100);
    if (error) throw error;
    return data ?? [];
  }});
  const meetingAssistantFlag = useQuery({ queryKey: ['admin-feature-flag', 'meeting-assistant'], enabled: admin, queryFn: async () => { const { data, error } = await supabase.from('app_feature_flags').select('enabled').eq('key', 'meeting_assistant').maybeSingle(); if (error) throw error; return data?.enabled === true; } });
  const adminLogs = useQuery({ queryKey: ['admin-change-logs'], enabled: admin, queryFn: async () => {
    const { data, error } = await supabase.from('admin_change_logs').select('id,actor_id,action,entity_type,entity_id,label,created_at').order('created_at', { ascending: false }).limit(100);
    if (error) throw error;
    return data ?? [];
  }});
  const toggleMeetingAssistant = useMutation({ mutationFn: async () => { if (!user) throw new Error('Sessão administrativa não encontrada.'); const enabled = meetingAssistantFlag.data !== true; const { error } = await supabase.from('app_feature_flags').upsert({ key: 'meeting_assistant', enabled, updated_by: user.id, updated_at: new Date().toISOString() }, { onConflict: 'key' }); if (error) throw error; return enabled; }, onSuccess: async enabled => { setNotice(enabled ? 'Assistente de reunião liberado para os membros.' : 'Acesso ao assistente de reunião bloqueado.'); await qc.invalidateQueries({ queryKey: ['admin-feature-flag', 'meeting-assistant'] }); await qc.invalidateQueries({ queryKey: ['feature-flag', 'meeting-assistant'] }); }, onError: () => setNotice('Não foi possível alterar. Confira se a migração app_feature_flags já foi aplicada na base do Lovable Cloud.') });
  const grants = useQuery({ queryKey: ['admin-grants', memberId], enabled: admin && !!memberId, queryFn: async () => {
    const { data, error } = await supabase.from('material_access').select('scope,material_id').eq('user_id', memberId);
    if (error) throw error;
    return data ?? [];
  }});
  useEffect(() => {
    if (grants.data) setSelected([...new Set(grants.data.flatMap(g => g.scope === 'all' && g.material_id === '*' ? activities.map(a => a.id) : g.scope === 'category' ? activities.filter(a => a.category === g.material_id).map(a => a.id) : g.scope === 'activity' ? [g.material_id] : []))]);
  }, [grants.data]);
  const currentCategory = useMemo(() => activities.filter(a => a.category === categoryId), [categoryId]);
  const contentItems = useMemo<AdminContentItem[]>(() => {
    const activityItems: AdminContentItem[] = activities.map(item => ({ id: 'activity-' + item.id, kind: 'Dinâmica', title: item.title, description: item.summary, detail: categories.find(category => category.id === item.category)?.name ?? 'Dinâmica' }));
    const quizItems: AdminContentItem[] = [
      ...questionBank.map((item, index) => ({ id: 'quiz-' + index, kind: 'Pergunta' as const, title: item.question, description: item.explanation, detail: item.category + ' · ' + item.difficulty + ' · Original' })),
      ...(customQuizQuestions.data ?? []).map(item => ({ id: 'quiz-custom-' + item.id, kind: 'Pergunta' as const, title: item.question, description: item.explanation, detail: item.category + ' · ' + item.difficulty + (item.active ? ' · ADM ativa' : ' · ADM inativa') })),
    ];
    const tipItems: AdminContentItem[] = faithTips.map(item => ({ id: 'tip-' + item.id, kind: 'Dica', title: item.title, description: item.summary, detail: item.reference ?? 'Reflexão e prática' }));
    const challengeItems: AdminContentItem[] = dailyChallenges.map((item, index) => ({ id: 'challenge-' + index, kind: 'Desafio', title: item.title, description: item.reflection, detail: item.theme + ' · ' + item.verse }));
    const meditationItems: AdminContentItem[] = dailyMeditations.map(item => ({ id: 'meditation-' + item.day, kind: 'Meditação', title: item.title, description: item.message, detail: `Dia ${item.day} · ${item.scripture}` }));
    const all = [...activityItems, ...quizItems, ...tipItems, ...challengeItems, ...meditationItems];
    const term = contentSearch.trim().toLocaleLowerCase('pt-BR');
    return all.filter(item => (contentFilter === 'all' || (contentFilter === 'activity' && item.kind === 'Dinâmica') || (contentFilter === 'quiz' && item.kind === 'Pergunta') || (contentFilter === 'tip' && item.kind === 'Dica') || (contentFilter === 'challenge' && item.kind === 'Desafio') || (contentFilter === 'meditation' && item.kind === 'Meditação')) && (!term || `${item.title} ${item.description} ${item.detail}`.toLocaleLowerCase('pt-BR').includes(term)));
  }, [contentFilter, contentSearch, customQuizQuestions.data]);
  const filteredMembers = useMemo(() => (members.data ?? []).filter(m => ((m.name ?? '') + ' ' + (m.email ?? '')).toLocaleLowerCase('pt-BR').includes(memberSearch.trim().toLocaleLowerCase('pt-BR'))), [members.data, memberSearch]);
  useEffect(() => {
    if (filteredMembers.length && !filteredMembers.some(m => m.id === memberId)) {
      setMemberId(filteredMembers[0].id);
      setSelected([]);
      setNotice('');
    } else if (!filteredMembers.length && memberId) {
      setMemberId('');
      setSelected([]);
      setNotice('');
    }
  }, [filteredMembers, memberId]);
  const memberReport = useMemo(() => {
    const rows = members.data ?? [];
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const last30 = new Date(now);
    last30.setDate(now.getDate() - 30);
    const thisMonth = rows.filter(m => new Date(m.created_at) >= startOfMonth).length;
    const recent = rows.filter(m => new Date(m.created_at) >= last30).length;
    const months = Array.from({ length: 6 }, (_, index) => {
      const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
      const next = new Date(date.getFullYear(), date.getMonth() + 1, 1);
      return { label: date.toLocaleDateString('pt-BR', { month: 'short' }), count: rows.filter(m => { const created = new Date(m.created_at); return created >= date && created < next; }).length };
    });
    return { thisMonth, recent, months, max: Math.max(1, ...months.map(m => m.count)) };
  }, [members.data]);
  const memberActivityRows = useMemo(() => {
    const events = activityEvents.data?.events ?? [];
    return (members.data ?? []).map(member => {
      const mine = events.filter(event => event.user_id === member.id);
      return {
        ...member,
        total: mine.length,
        quiz: mine.filter(event => event.event_type === 'quiz_completed').length,
        dynamics: mine.filter(event => event.event_type === 'dynamic_completed').length,
        tips: mine.filter(event => event.event_type === 'tip_read').length,
        challenges: mine.filter(event => event.event_type === 'daily_challenge_completed').length,
        meditations: mine.filter(event => event.event_type === 'pao_nosso_read').length,
      };
    }).filter(member => member.total > 0).sort((a, b) => b.total - a.total || a.name.localeCompare(b.name, 'pt-BR')).slice(0, 20);
  }, [members.data, activityEvents.data?.events]);
  const categorySelected = currentCategory.length > 0 && currentCategory.every(a => selected.includes(a.id));
  const save = useMutation({ mutationFn: () => savePermissions({ data: { userId: memberId, ids: selected } }), onSuccess: async () => {
    setNotice('Permissões atualizadas com sucesso.');
    await qc.invalidateQueries({ queryKey: ['admin-grants', memberId] });
    await qc.invalidateQueries({ queryKey: ['account-access'] });
  }, onError: () => setNotice('Não foi possível salvar. Confira sua conexão e tente novamente.') });
  const createAnnouncement = useMutation({
    mutationFn: async () => {
      if (!user || !announcementTitle.trim() || !announcementBody.trim()) throw new Error('Preencha o título e a mensagem.');
      const { error } = await supabase.from('announcements').insert({
        title: announcementTitle.trim(),
        body: announcementBody.trim(),
        published: true,
        created_by: user.id,
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      setAnnouncementTitle('');
      setAnnouncementBody('');
      setNotice('Comunicado publicado para os membros.');
      await qc.invalidateQueries({ queryKey: ['admin-announcements'] });
    },
    onError: () => setNotice('Não foi possível publicar. A base do Lovable Cloud precisa estar atualizada e sua conexão ativa.'),
  });
  const deleteAnnouncement = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('announcements').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: async () => {
      setNotice('Comunicado removido.');
      await qc.invalidateQueries({ queryKey: ['admin-announcements'] });
    },
    onError: () => setNotice('Não foi possível remover o comunicado.'),
  });
  const saveActivityOverride = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('Sessão administrativa não encontrada.');
      if (!activities.some(item => item.id === activityDraftId)) throw new Error('Selecione uma dinâmica válida.');
      const payload = {
        activity_id: activityDraftId,
        title: activityDraft.title.trim(),
        summary: activityDraft.summary.trim(),
        people: activityDraft.people.trim(),
        duration: activityDraft.duration.trim(),
        objective: activityDraft.objective.trim(),
        materials: activityDraft.materials.trim(),
        free: activityDraft.free.trim(),
        steps: activityDraft.steps.split('\n').map(step => step.trim()).filter(Boolean),
        tip: activityDraft.tip.trim(),
        updated_by: user.id,
        updated_at: new Date().toISOString(),
      };
      if (payload.title.length < 3 || payload.summary.length < 3 || payload.people.length < 2 || payload.duration.length < 2 || payload.objective.length < 3 || payload.materials.length < 3 || payload.free.length < 3 || payload.steps.length === 0 || payload.tip.length < 3) throw new Error('Preencha todos os campos.');
      const { error } = await supabase.from('activity_overrides').upsert(payload, { onConflict: 'activity_id' });
      if (error) throw error;
    },
    onSuccess: async () => {
      setNotice('Dinâmica ou jogo atualizado por completo. A alteração aparecerá para os membros.');
      await qc.invalidateQueries({ queryKey: ['admin-activity-overrides'] });
      await qc.invalidateQueries({ queryKey: ['activity-overrides'] });
    },
    onError: () => setNotice('Não foi possível salvar. Confira se a atualização do esquema já foi aplicada na base do Lovable Cloud.'),
  });
  const restoreActivityOriginal = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('activity_overrides').delete().eq('activity_id', activityDraftId);
      if (error) throw error;
    },
    onSuccess: async () => {
      setNotice('Conteúdo original restaurado. A edição personalizada foi removida.');
      await qc.invalidateQueries({ queryKey: ['admin-activity-overrides'] });
      await qc.invalidateQueries({ queryKey: ['activity-overrides'] });
      await qc.invalidateQueries({ queryKey: ['admin-activity-detail', activityDraftId] });
    },
    onError: () => setNotice('Não foi possível restaurar. Confira a atualização do esquema no Lovable Cloud.'),
  });
  function selectActivityToEdit(id: string) {
    if (!activities.some(item => item.id === id)) return;
    setActivityDraftId(id);
    setNotice('');
  }
  useEffect(() => {
    const original = activityOriginal.data;
    if (!original) return;
    const override = activityOverrides.data?.find(item => item.activity_id === activityDraftId);
    setActivityDraft({
      title: override?.title ?? original.title,
      summary: override?.summary ?? original.summary,
      people: override?.people ?? original.people,
      duration: override?.duration ?? original.duration,
      objective: override?.objective ?? original.objective,
      materials: override?.materials ?? original.materials,
      free: override?.free ?? original.free,
      steps: (override?.steps ?? original.steps).join('\n'),
      tip: override?.tip ?? original.tip,
    });
  }, [activityDraftId, activityOriginal.data, activityOverrides.data]);
  const saveChallengeOverride = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('Sessão administrativa não encontrada.');
      const payload = {
        challenge_id: challengeDraft.challenge_id,
        title: challengeDraft.title.trim(),
        theme: challengeDraft.theme.trim(),
        verse: challengeDraft.verse.trim(),
        reflection: challengeDraft.reflection.trim(),
        action: challengeDraft.action.trim(),
        prayer: challengeDraft.prayer.trim(),
        updated_by: user.id,
      };
      if (Object.entries(payload).some(([key, value]) => key !== 'challenge_id' && key !== 'updated_by' && typeof value === 'string' && value.length < 3)) {
        throw new Error('Preencha todos os campos do desafio.');
      }
      const { error } = await supabase.from('daily_challenge_overrides').upsert(payload, { onConflict: 'challenge_id' });
      if (error) throw error;
    },
    onSuccess: async () => {
      setNotice('Desafio atualizado. A alteração aparecerá no Desafio do Dia.');
      await qc.invalidateQueries({ queryKey: ['admin-challenge-overrides'] });
      await qc.invalidateQueries({ queryKey: ['daily-challenge-overrides'] });
    },
    onError: () => setNotice('Não foi possível salvar. Confira se a atualização do esquema já foi aplicada na base do Lovable Cloud.'),
  });
  function selectChallengeToEdit(id: number) {
    const original = dailyChallenges[id - 1];
    const override = challengeOverrides.data?.find(item => item.challenge_id === id);
    if (!original) return;
    setChallengeDraft({ challenge_id: id, title: override?.title ?? original.title, theme: override?.theme ?? original.theme, verse: override?.verse ?? original.verse, reflection: override?.reflection ?? original.reflection, action: override?.action ?? original.action, prayer: override?.prayer ?? original.prayer });
    setNotice('');
  }
  const saveTipOverride = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('Sessão administrativa não encontrada.');
      const payload = {
        tip_id: tipDraft.tip_id,
        title: tipDraft.title.trim(),
        summary: tipDraft.summary.trim(),
        reflection: tipDraft.reflection.trim(),
        action: tipDraft.action.trim(),
        reference: tipDraft.reference.trim() || null,
        updated_by: user.id,
      };
      if (payload.title.length < 3 || payload.summary.length < 3 || payload.reflection.length < 3 || payload.action.length < 3) {
        throw new Error('Preencha título, resumo, reflexão e ação prática.');
      }
      const { error } = await supabase.from('faith_tip_overrides').upsert(payload, { onConflict: 'tip_id' });
      if (error) throw error;
    },
    onSuccess: async () => {
      setNotice('Dica atualizada e publicada para os membros.');
      await qc.invalidateQueries({ queryKey: ['admin-tip-overrides'] });
      await qc.invalidateQueries({ queryKey: ['faith-tip-overrides'] });
    },
    onError: () => setNotice('Não foi possível salvar. Confira se a atualização do esquema já foi aplicada na base do Lovable Cloud.'),
  });
  function selectTipToEdit(id: number) {
    const original = faithTips.find(tip => tip.id === id);
    const override = tipOverrides.data?.find(item => item.tip_id === id);
    if (!original) return;
    setTipDraft({
      tip_id: id,
      title: override?.title ?? original.title,
      summary: override?.summary ?? original.summary,
      reflection: override?.reflection ?? original.reflection,
      action: override?.action ?? original.action,
      reference: override?.reference ?? original.reference ?? '',
    });
    setNotice('');
  }
  const saveCustomQuizQuestion = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('Sessão administrativa não encontrada.');
      const options = quizDraft.options.map(option => option.trim());
      if (quizDraft.question.trim().length < 8 || options.some(option => !option) || quizDraft.explanation.trim().length < 3) {
        throw new Error('Preencha a pergunta, as quatro alternativas e a explicação.');
      }
      const payload = {
        question: quizDraft.question.trim(),
        options,
        answer: quizDraft.answer,
        category: quizDraft.category,
        difficulty: quizDraft.difficulty,
        explanation: quizDraft.explanation.trim(),
        reference: quizDraft.reference.trim() || null,
        reflection: quizDraft.reflection.trim() || null,
      };
      const result = quizEditingId
        ? await supabase.from('admin_quiz_questions').update(payload).eq('id', quizEditingId)
        : await supabase.from('admin_quiz_questions').insert({ ...payload, created_by: user.id, active: true });
      if (result.error) throw result.error;
    },
    onSuccess: async () => {
      setQuizDraft(emptyQuizDraft);
      setQuizEditingId(null);
      setQuizEditorOpen(false);
      setNotice('Pergunta salva. Ela já está disponível no Quiz dos membros.');
      await qc.invalidateQueries({ queryKey: ['admin-custom-quiz'] });
      await qc.invalidateQueries({ queryKey: ['quiz-custom-questions'] });
    },
    onError: () => setNotice('Não foi possível salvar. Confira se a atualização do esquema já foi aplicada na base do Lovable Cloud.'),
  });
  const toggleCustomQuizQuestion = useMutation({
    mutationFn: async (item: { id: string; active: boolean }) => {
      const { error } = await supabase.from('admin_quiz_questions').update({ active: !item.active }).eq('id', item.id);
      if (error) throw error;
    },
    onSuccess: async () => {
      setNotice('Status da pergunta atualizado.');
      await qc.invalidateQueries({ queryKey: ['admin-custom-quiz'] });
      await qc.invalidateQueries({ queryKey: ['quiz-custom-questions'] });
    },
    onError: () => setNotice('Não foi possível alterar o status desta pergunta.'),
  });
  function editCustomQuizQuestion(item: NonNullable<typeof customQuizQuestions.data>[number]) {
    setQuizEditingId(item.id);
    setQuizDraft({
      question: item.question,
      options: item.options as [string, string, string, string],
      answer: item.answer,
      category: item.category,
      difficulty: item.difficulty,
      explanation: item.explanation,
      reference: item.reference ?? '',
      reflection: item.reflection ?? '',
    });
    setQuizEditorOpen(true);
    setNotice('');
  }
  function resetQuizEditor() {
    setQuizDraft(emptyQuizDraft);
    setQuizEditingId(null);
    setQuizEditorOpen(false);
  }

  function toggleCategory() {
    const ids = currentCategory.map(a => a.id);
    setSelected(old => categorySelected ? old.filter(id => !ids.includes(id)) : [...new Set([...old, ...ids])]);
  }
  function toggleActivity(id: string) { setSelected(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]); }
  function exportMembers() {
    const rows = filteredMembers.map(m => [m.name ?? '', m.email ?? '', new Date(m.created_at).toLocaleDateString('pt-BR')]);
    const csv = [['Nome', 'E-mail', 'Cadastro'], ...rows].map(row => row.map(value => '"' + String(value).replace(/"/g, '""') + '"').join(';')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = 'membros-trilha-jovem-ativa.csv'; link.click(); URL.revokeObjectURL(url);
  }

  if (!ready) return <div className="admin-state">Verificando acesso...</div>;
  if (!user) return <div className="admin-state"><ShieldCheck size={30}/><h1>Central ADM</h1><p>Entre na sua conta para continuar.</p><Link className="primary-button" to="/conta">Entrar</Link></div>;
  if (!admin) return <div className="admin-state"><ShieldCheck size={30}/><h1>Acesso restrito</h1><p>Esta área está disponível somente para o administrador.</p><Link className="secondary-button" to="/inicio">Voltar ao início</Link></div>;

  return <section className="admin-page admin-hub">
    <Link to="/conta" className="back-link"><ArrowLeft size={15}/> Minha conta</Link>
    <div className="admin-hub-heading"><span className="eyebrow">FJU • GESTÃO</span><span className="admin-secure"><ShieldCheck size={14}/> Área protegida</span></div>
    <h1>Central ADM</h1>
    <p className="account-muted">Tudo o que você precisa para acompanhar e administrar o Trilha Jovem Ativa.</p>

    <div className="admin-welcome">
      <div className="admin-welcome-icon"><LayoutDashboard size={22}/></div>
      <div><strong>Painel de controle</strong><span>Gerencie membros e acompanhe a estrutura do aplicativo.</span></div>
    </div>

    <CoordinatorPanel adminId={user.id}/>
    <div className="admin-metrics">
      <article className="admin-metric"><span><Users size={16}/></span><strong>{members.data?.length ?? '—'}</strong><small>Membros cadastrados</small></article>
      <article className="admin-metric"><span><BookOpenCheck size={16}/></span><strong>{activities.length}</strong><small>Dinâmicas disponíveis</small></article>
      <article className="admin-metric"><span><LibraryBig size={16}/></span><strong>{categories.length}</strong><small>Categorias</small></article>
    </div>

    <div className="admin-section-title"><div><span className="eyebrow">ÁREAS ADMINISTRATIVAS</span><h2>O que deseja gerenciar?</h2></div></div>
    <div className="admin-module-grid">
      {modules.map(item => {
        const Icon = item.icon;
        const active = item.ready;
        return <button type="button" key={item.id} className={`admin-module-card ${active ? 'is-ready' : 'is-planned'} `} onClick={() => active && setSection(item.id as Section)} disabled={!active}>
          <span className="admin-module-icon"><Icon size={19}/></span>
          <span className="admin-module-copy"><strong>{item.title}</strong><small>{item.description}</small></span>
          {active ? <ChevronRight size={17}/> : <span className="admin-coming"><LockKeyhole size={11}/> Em breve</span>}
        </button>;
      })}
    </div>

    {section === 'meeting-assistant' ? <div className="admin-overview-panel">
      <div className="admin-section-title"><div><span className="eyebrow">PUBLICAÇÃO DE RECURSO</span><h2>Assistente de reunião</h2></div><button type="button" className="admin-back-overview" onClick={() => { setSection('overview'); setNotice(''); }}>Visão geral</button></div>
      <p className="account-muted">Controle se o botão do Assistente de Reunião aparece ao lado de “Escolha como se conectar” na página Brincadeiras. Quando bloqueado, a página também impede o acesso pelo endereço direto.</p>
      {meetingAssistantFlag.isLoading ? <p className="admin-state">Consultando liberação...</p> : meetingAssistantFlag.error ? <p className="account-error">Não foi possível consultar a liberação. Verifique se a migração do recurso foi aplicada.</p> : <div className="admin-overview-row"><span><Sparkles size={17}/></span><div><strong>{meetingAssistantFlag.data ? 'Recurso liberado' : 'Recurso bloqueado'}</strong><small>{meetingAssistantFlag.data ? 'O botão está visível para os membros conectados.' : 'Somente o ADM vê esta opção até liberar o acesso.'}</small></div><button type="button" disabled={toggleMeetingAssistant.isPending} onClick={() => { setNotice(''); toggleMeetingAssistant.mutate(); }}>{toggleMeetingAssistant.isPending ? 'Salvando...' : meetingAssistantFlag.data ? 'Bloquear acesso' : 'Liberar acesso'}</button></div>}
      {notice && <p className={toggleMeetingAssistant.isError ? 'account-error' : 'account-success'} role="status">{notice}</p>}
      <p className="admin-honesty-note">A liberação é salva no banco compartilhado e só pode ser alterada por uma conta com permissão ADM.</p>
    </div> : section === 'game' ? <div className="admin-overview-panel"><div className="admin-section-title"><div><span className="eyebrow">ÁREA EXCLUSIVA DO ADMINISTRADOR</span><h2>Arena de Cartas</h2></div><button type="button" className="admin-back-overview" onClick={() => setSection('overview')}>Voltar ao ADM</button></div><p className="account-muted">Seu espaço de duelo exclusivo do administrador. Monte estratégias com monstros, magias e armadilhas.</p><CardDuelGame /></div> : section === 'content' ? <div className="admin-overview-panel">
      <div className="admin-section-title"><div><span className="eyebrow">BIBLIOTECA DO APLICATIVO</span><h2>Central de conteúdos</h2></div><button type="button" className="admin-back-overview" onClick={() => setSection('overview')}>Visão geral</button></div>
      <p className="account-muted">Consulte, edite e publique conteúdos do aplicativo. As versões originais continuam preservadas como base de recuperação.</p>
      <div className="admin-metrics admin-content-metrics">
        <article className="admin-metric"><span><BookOpenCheck size={16}/></span><strong>{activities.length}</strong><small>Dinâmicas</small></article>
        <article className="admin-metric"><span><ClipboardList size={16}/></span><strong>{TOTAL_QUESTIONS + (customQuizQuestions.data?.filter(item => item.active).length ?? 0)}</strong><small>Perguntas do quiz</small></article>
        <article className="admin-metric"><span><LibraryBig size={16}/></span><strong>{faithTips.length}</strong><small>50 Dicas</small></article>
        <article className="admin-metric"><span><LayoutDashboard size={16}/></span><strong>{dailyChallenges.length}</strong><small>Desafios cadastrados</small></article>
        <article className="admin-metric"><span><BookOpenCheck size={16}/></span><strong>{dailyMeditations.length}</strong><small>Meditações do Pão Nosso</small></article>
      </div>
      <div className="admin-content-editor">
        <div className="admin-section-title"><div><span className="eyebrow">CONTEÚDO ADMINISTRÁVEL</span><h3>Perguntas extras do Quiz</h3></div><button type="button" className="admin-back-overview" onClick={() => { setQuizEditorOpen(value => !value); setQuizEditingId(null); setQuizDraft(emptyQuizDraft); }}>{quizEditorOpen ? 'Fechar' : <><Plus size={14}/> Nova pergunta</>}</button></div>
        <p className="account-muted">Cadastre perguntas extras sem alterar as 600 perguntas originais. As novas perguntas ativas entram automaticamente nas rodadas dos membros.</p>
        {quizEditorOpen && <div className="admin-quiz-editor">
          <label className="admin-label" htmlFor="adm-quiz-question">Pergunta</label>
          <textarea id="adm-quiz-question" className="admin-select" rows={3} maxLength={500} value={quizDraft.question} onChange={e => setQuizDraft({...quizDraft, question:e.target.value})} placeholder="Escreva a pergunta..."/>
          <div className="admin-quiz-fields">
            <label><span className="admin-label">Categoria</span><select className="admin-select" value={quizDraft.category} onChange={e => setQuizDraft({...quizDraft, category:e.target.value as QuizDraft['category']})}><option>Conhecimentos gerais</option><option>Bíblia</option><option>Pegadinhas</option></select></label>
            <label><span className="admin-label">Dificuldade</span><select className="admin-select" value={quizDraft.difficulty} onChange={e => setQuizDraft({...quizDraft, difficulty:e.target.value as QuizDraft['difficulty']})}><option>Fácil</option><option>Médio</option><option>Difícil</option></select></label>
          </div>
          <span className="admin-label">Quatro alternativas</span>
          {quizDraft.options.map((option,index) => <label className="admin-quiz-option-field" key={index}><span>{String.fromCharCode(65+index)}</span><input className="admin-select" maxLength={240} value={option} onChange={e => setQuizDraft({...quizDraft, options:quizDraft.options.map((value,i) => i===index ? e.target.value : value) as QuizDraft['options']})} placeholder={'Alternativa '+String.fromCharCode(65+index)}/></label>)}
          <label className="admin-label" htmlFor="adm-quiz-answer">Resposta correta</label>
          <select id="adm-quiz-answer" className="admin-select" value={quizDraft.answer} onChange={e => setQuizDraft({...quizDraft, answer:Number(e.target.value)})}>{quizDraft.options.map((option,index)=><option key={index} value={index}>{String.fromCharCode(65+index)} — {option.trim() || 'Alternativa não preenchida'}</option>)}</select>
          <label className="admin-label" htmlFor="adm-quiz-explanation">Explicação da resposta</label>
          <textarea id="adm-quiz-explanation" className="admin-select" rows={3} maxLength={1200} value={quizDraft.explanation} onChange={e => setQuizDraft({...quizDraft, explanation:e.target.value})} placeholder="Explique por que essa é a resposta correta..."/>
          <label className="admin-label" htmlFor="adm-quiz-reference">Referência (opcional)</label>
          <input id="adm-quiz-reference" className="admin-select" maxLength={160} value={quizDraft.reference} onChange={e => setQuizDraft({...quizDraft, reference:e.target.value})} placeholder="Ex.: João 3:16"/>
          <label className="admin-label" htmlFor="adm-quiz-reflection">Reflexão (opcional)</label>
          <textarea id="adm-quiz-reflection" className="admin-select" rows={2} maxLength={600} value={quizDraft.reflection} onChange={e => setQuizDraft({...quizDraft, reflection:e.target.value})} placeholder="Uma aplicação prática ou reflexão..."/>
          <div className="admin-announcement-footer"><small>{quizEditingId ? 'Editando pergunta cadastrada pelo ADM' : 'Nova pergunta para o banco do Quiz'}</small><div><button type="button" className="admin-back-overview" onClick={resetQuizEditor}>Cancelar</button><button type="button" className="primary-button" disabled={saveCustomQuizQuestion.isPending} onClick={() => { setNotice(''); saveCustomQuizQuestion.mutate(); }}><Save size={15}/>{saveCustomQuizQuestion.isPending ? 'Salvando...' : 'Salvar pergunta'}</button></div></div>
        </div>}
        {customQuizQuestions.isLoading ? <p className="admin-state">Carregando perguntas extras...</p> : customQuizQuestions.error ? <p className="admin-honesty-note">A tabela de perguntas extras ainda aguarda a atualização do esquema na base do Lovable Cloud. O banco original do Quiz continua funcionando normalmente.</p> : <div className="admin-custom-quiz-list">
          {(customQuizQuestions.data ?? []).map(item => <article className="admin-custom-quiz-item" key={item.id}><div><span>{item.category} · {item.difficulty} · {item.active ? 'Ativa' : 'Inativa'}</span><strong>{item.question}</strong><small>Resposta: {item.options[item.answer]}</small></div><div className="admin-custom-quiz-actions"><button type="button" title="Editar pergunta" aria-label="Editar pergunta" onClick={() => editCustomQuizQuestion(item)}><Pencil size={15}/></button><button type="button" title={item.active ? 'Desativar pergunta' : 'Ativar pergunta'} aria-label={item.active ? 'Desativar pergunta' : 'Ativar pergunta'} disabled={toggleCustomQuizQuestion.isPending} onClick={() => toggleCustomQuizQuestion.mutate({id:item.id,active:item.active})}><Power size={15}/></button></div></article>)}
          {!customQuizQuestions.data?.length && <p className="admin-state">Nenhuma pergunta extra cadastrada ainda.</p>}
        </div>}
      </div>
      <div className="admin-content-editor">
        <div className="admin-section-title"><div><span className="eyebrow">EDIÇÃO PUBLICADA</span><h3>Gerenciar 50 Dicas</h3></div></div>
        <p className="account-muted">Escolha uma das 50 dicas para ajustar o título, resumo, reflexão, ação prática e referência. A alteração aparece também na área 50 Dicas dos membros; o texto original fica preservado no código como base de recuperação.</p>
        <label className="admin-label" htmlFor="adm-tip-select">Dica para editar</label>
        <select id="adm-tip-select" className="admin-select" value={tipDraft.tip_id} onChange={e => selectTipToEdit(Number(e.target.value))}>
          {faithTips.map(item => <option key={item.id} value={item.id}>Dica {String(item.id).padStart(2,'0')} — {item.title}</option>)}
        </select>
        <div className="admin-quiz-editor">
          <label className="admin-label" htmlFor="adm-tip-title">Título</label>
          <input id="adm-tip-title" className="admin-select" maxLength={160} value={tipDraft.title} onChange={e => setTipDraft({...tipDraft,title:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-tip-summary">Resumo</label>
          <textarea id="adm-tip-summary" className="admin-select" rows={3} maxLength={900} value={tipDraft.summary} onChange={e => setTipDraft({...tipDraft,summary:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-tip-reflection">Para refletir</label>
          <textarea id="adm-tip-reflection" className="admin-select" rows={2} maxLength={600} value={tipDraft.reflection} onChange={e => setTipDraft({...tipDraft,reflection:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-tip-action">Coloque em prática</label>
          <textarea id="adm-tip-action" className="admin-select" rows={2} maxLength={600} value={tipDraft.action} onChange={e => setTipDraft({...tipDraft,action:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-tip-reference">Referência bíblica (opcional)</label>
          <input id="adm-tip-reference" className="admin-select" maxLength={160} value={tipDraft.reference} onChange={e => setTipDraft({...tipDraft,reference:e.target.value})} placeholder="Ex.: Provérbios 3:6"/>
          <div className="admin-announcement-footer"><small>{tipOverrides.data?.some(item => item.tip_id === tipDraft.tip_id) ? 'Esta dica já possui uma versão editada' : 'Mostrando o conteúdo original até salvar uma alteração'}</small><button type="button" className="primary-button" disabled={saveTipOverride.isPending} onClick={() => {setNotice('');saveTipOverride.mutate();}}><Save size={15}/>{saveTipOverride.isPending ? 'Salvando...' : 'Salvar alteração'}</button></div>
        </div>
        {tipOverrides.isError && <p className="admin-honesty-note">A tabela de edições das dicas ainda aguarda a atualização do esquema na base do Lovable Cloud. O conteúdo original continua disponível aos membros.</p>}
      </div>
      <div className="admin-content-editor">
        <div className="admin-section-title"><div><span className="eyebrow">EDIÇÃO PUBLICADA</span><h3>Gerenciar Desafio do Dia</h3></div></div>
        <p className="account-muted">Edite os 14 desafios que se alternam ao longo do ano. A atualização aparece na tela Desafio do Dia para os membros, mantendo o ciclo e o conteúdo original como base de recuperação.</p>
        <label className="admin-label" htmlFor="adm-challenge-select">Desafio para editar</label>
        <select id="adm-challenge-select" className="admin-select" value={challengeDraft.challenge_id} onChange={e => selectChallengeToEdit(Number(e.target.value))}>
          {dailyChallenges.map((item,index) => <option key={index} value={index+1}>Desafio {String(index+1).padStart(2,'0')} — {item.title}</option>)}
        </select>
        <div className="admin-quiz-editor">
          <label className="admin-label" htmlFor="adm-challenge-title">Título</label>
          <input id="adm-challenge-title" className="admin-select" maxLength={160} value={challengeDraft.title} onChange={e => setChallengeDraft({...challengeDraft,title:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-challenge-theme">Tema</label>
          <input id="adm-challenge-theme" className="admin-select" maxLength={120} value={challengeDraft.theme} onChange={e => setChallengeDraft({...challengeDraft,theme:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-challenge-verse">Versículo / referência</label>
          <input id="adm-challenge-verse" className="admin-select" maxLength={160} value={challengeDraft.verse} onChange={e => setChallengeDraft({...challengeDraft,verse:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-challenge-reflection">Para refletir</label>
          <textarea id="adm-challenge-reflection" className="admin-select" rows={3} maxLength={900} value={challengeDraft.reflection} onChange={e => setChallengeDraft({...challengeDraft,reflection:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-challenge-action">Missão de hoje</label>
          <textarea id="adm-challenge-action" className="admin-select" rows={3} maxLength={700} value={challengeDraft.action} onChange={e => setChallengeDraft({...challengeDraft,action:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-challenge-prayer">Momento de oração</label>
          <textarea id="adm-challenge-prayer" className="admin-select" rows={3} maxLength={700} value={challengeDraft.prayer} onChange={e => setChallengeDraft({...challengeDraft,prayer:e.target.value})}/>
          <div className="admin-announcement-footer"><small>{challengeOverrides.data?.some(item => item.challenge_id === challengeDraft.challenge_id) ? 'Este desafio possui uma versão editada' : 'Conteúdo original até salvar uma alteração'}</small><button type="button" className="primary-button" disabled={saveChallengeOverride.isPending} onClick={() => {setNotice('');saveChallengeOverride.mutate();}}><Save size={15}/>{saveChallengeOverride.isPending ? 'Salvando...' : 'Salvar desafio'}</button></div>
        </div>
        {challengeOverrides.isError && <p className="admin-honesty-note">A tabela de edições dos desafios ainda aguarda a atualização do esquema na base do Lovable Cloud. O conteúdo original continua disponível aos membros.</p>}
      </div>
      <div className="admin-content-links">
        <Link to="/brincadeiras"><BookOpenCheck size={15}/> Abrir dinâmicas <ExternalLink size={13}/></Link>
        <Link to="/quiz"><ClipboardList size={15}/> Abrir quiz <ExternalLink size={13}/></Link>
        <Link to="/50-dicas"><LibraryBig size={15}/> Abrir 50 Dicas <ExternalLink size={13}/></Link>
        <Link to="/pao-nosso"><BookOpenCheck size={15}/> Abrir Pão Nosso <ExternalLink size={13}/></Link>
        <Link to="/desafio-do-dia"><LayoutDashboard size={15}/> Abrir Desafio do Dia <ExternalLink size={13}/></Link>
      </div>
      <div className="admin-content-editor">
        <div className="admin-section-title"><div><span className="eyebrow">DINÂMICAS E JOGOS</span><h3>Editar apresentação</h3></div></div>
        <p className="account-muted">Edite a apresentação e todo o conteúdo: objetivo, materiais, alternativa sem custo, passo a passo e dica para o líder. O conteúdo original permanece preservado como base de recuperação.</p>
        <label className="admin-label" htmlFor="adm-activity-select">Dinâmica ou jogo</label>
        <select id="adm-activity-select" className="admin-select" value={activityDraftId} onChange={e => selectActivityToEdit(e.target.value)}>
          {activities.map(item => <option key={item.id} value={item.id}>{categories.find(category => category.id === item.category)?.name ?? 'Atividade'} — {item.title}</option>)}
        </select>
        <div className="admin-quiz-editor">
          <label className="admin-label" htmlFor="adm-activity-title">Título</label>
          <input id="adm-activity-title" className="admin-select" maxLength={160} value={activityDraft.title} onChange={e => setActivityDraft({...activityDraft,title:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-activity-summary">Resumo</label>
          <textarea id="adm-activity-summary" className="admin-select" rows={3} maxLength={900} value={activityDraft.summary} onChange={e => setActivityDraft({...activityDraft,summary:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-activity-people">Participantes</label>
          <input id="adm-activity-people" className="admin-select" maxLength={120} value={activityDraft.people} onChange={e => setActivityDraft({...activityDraft,people:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-activity-duration">Duração</label>
          <input id="adm-activity-duration" className="admin-select" maxLength={80} value={activityDraft.duration} onChange={e => setActivityDraft({...activityDraft,duration:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-activity-objective">Objetivo</label>
          <textarea id="adm-activity-objective" className="admin-select" rows={3} maxLength={1600} value={activityDraft.objective} onChange={e => setActivityDraft({...activityDraft,objective:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-activity-materials">Materiais necessários</label>
          <textarea id="adm-activity-materials" className="admin-select" rows={3} maxLength={1200} value={activityDraft.materials} onChange={e => setActivityDraft({...activityDraft,materials:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-activity-free">Opção sem custo</label>
          <textarea id="adm-activity-free" className="admin-select" rows={3} maxLength={1200} value={activityDraft.free} onChange={e => setActivityDraft({...activityDraft,free:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-activity-steps">Passo a passo (uma etapa por linha)</label>
          <textarea id="adm-activity-steps" className="admin-select" rows={7} maxLength={6000} value={activityDraft.steps} onChange={e => setActivityDraft({...activityDraft,steps:e.target.value})}/>
          <label className="admin-label" htmlFor="adm-activity-tip">Dica para o líder</label>
          <textarea id="adm-activity-tip" className="admin-select" rows={3} maxLength={1600} value={activityDraft.tip} onChange={e => setActivityDraft({...activityDraft,tip:e.target.value})}/>
          <div className="admin-announcement-footer"><small>{activityOverrides.data?.some(item => item.activity_id === activityDraftId) ? 'Esta atividade já possui uma apresentação editada' : 'Apresentação original até salvar uma alteração'}</small><button type="button" className="primary-button" disabled={saveActivityOverride.isPending} onClick={() => {setNotice('');saveActivityOverride.mutate();}}><Save size={15}/>{saveActivityOverride.isPending ? 'Salvando...' : 'Salvar conteúdo'}</button>{activityOverrides.data?.some(item => item.activity_id === activityDraftId) && <button type="button" className="secondary-button" disabled={restoreActivityOriginal.isPending} onClick={() => {setNotice('');restoreActivityOriginal.mutate();}}>{restoreActivityOriginal.isPending ? 'Restaurando...' : 'Restaurar original'}</button>}</div>
        </div>
        {activityOverrides.isError && <p className="admin-honesty-note">A tabela de edições das dinâmicas ainda aguarda a atualização do esquema na base do Lovable Cloud. O catálogo original continua disponível.</p>}
      </div>
      <label className="admin-label" htmlFor="content-search">Buscar no catálogo</label>
      <div className="admin-content-search"><Search size={17}/><input id="content-search" type="search" value={contentSearch} onChange={event => setContentSearch(event.target.value)} placeholder="Digite um título, pergunta ou tema..."/></div>
      <div className="admin-content-filters" role="group" aria-label="Filtrar tipo de conteúdo">
        <button type="button" className={contentFilter === 'all' ? 'active' : ''} onClick={() => setContentFilter('all')}>Todos</button>
        <button type="button" className={contentFilter === 'activity' ? 'active' : ''} onClick={() => setContentFilter('activity')}>Dinâmicas</button>
        <button type="button" className={contentFilter === 'quiz' ? 'active' : ''} onClick={() => setContentFilter('quiz')}>Quiz</button>
        <button type="button" className={contentFilter === 'tip' ? 'active' : ''} onClick={() => setContentFilter('tip')}>Dicas</button>
        <button type="button" className={contentFilter === 'challenge' ? 'active' : ''} onClick={() => setContentFilter('challenge')}>Desafios</button>
        <button type="button" className={contentFilter === 'meditation' ? 'active' : ''} onClick={() => setContentFilter('meditation')}>Pão Nosso</button>
      </div>
      <div className="admin-content-result-head"><strong>{contentItems.length} resultados</strong><small>Catálogo atual do aplicativo</small></div>
      <div className="admin-content-list">
        {contentItems.slice(0, 80).map(item => <article className="admin-content-item" key={item.id}><div><span>{item.kind} · {item.detail}</span><strong>{item.title}</strong><p>{item.description}</p></div></article>)}
        {!contentItems.length && <p className="admin-state">Nenhum conteúdo encontrado com essa busca.</p>}
      </div>
      {contentItems.length > 80 && <p className="admin-honesty-note">Mostrando os primeiros 80 resultados. Refine a busca para localizar outros itens. O catálogo completo permanece disponível.</p>}
      <p className="admin-honesty-note">Nesta etapa, o ADM já pode editar a apresentação das dinâmicas e jogos, cadastrar perguntas extras do Quiz, editar as 50 Dicas e administrar os 14 desafios rotativos. As versões originais permanecem preservadas como base de recuperação.</p>
    </div> : section === 'notices' ? <div className="admin-overview-panel">
      <div className="admin-section-title"><div><span className="eyebrow">COMUNICAÇÃO COM A EQUIPE</span><h2>Publicar comunicado</h2></div><button type="button" className="admin-back-overview" onClick={() => setSection('overview')}>Visão geral</button></div>
      <p className="account-muted">Os comunicados publicados aparecem na página inicial dos membros conectados.</p>
      <label className="admin-label" htmlFor="announcement-title">Título</label>
      <input id="announcement-title" className="admin-select" maxLength={100} value={announcementTitle} onChange={e => setAnnouncementTitle(e.target.value)} placeholder="Ex.: Aviso sobre o próximo encontro"/>
      <label className="admin-label" htmlFor="announcement-body">Mensagem</label>
      <textarea id="announcement-body" className="admin-select admin-announcement-textarea" maxLength={1200} rows={5} value={announcementBody} onChange={e => setAnnouncementBody(e.target.value)} placeholder="Escreva aqui o comunicado para os membros..."/>
      <div className="admin-announcement-footer"><small>{announcementBody.length}/1200 caracteres</small><button type="button" className="primary-button" disabled={!announcementTitle.trim() || !announcementBody.trim() || createAnnouncement.isPending} onClick={() => { setNotice(''); createAnnouncement.mutate(); }}><Send size={15}/>{createAnnouncement.isPending ? 'Publicando...' : 'Publicar comunicado'}</button></div>
      {notice && <p className={createAnnouncement.isError || deleteAnnouncement.isError ? 'account-error' : 'account-success'} role="status">{notice}</p>}
      <h3 className="admin-report-title">Comunicados cadastrados</h3>
      {announcements.isLoading ? <p className="admin-state">Carregando comunicados...</p> : announcements.error ? <p className="admin-honesty-note">A tabela de comunicados ainda aguarda a atualização do esquema na base do Lovable Cloud. Nenhum aviso será simulado.</p> : !announcements.data?.length ? <p className="admin-state">Nenhum comunicado publicado ainda.</p> : <div className="admin-announcement-list">
        {announcements.data.map(item => <article className="admin-announcement-item" key={item.id}><div><strong>{item.title}</strong><p>{item.body}</p><small>{new Date(item.created_at).toLocaleString('pt-BR')}</small></div><button type="button" aria-label={'Remover comunicado: ' + item.title} title="Remover comunicado" disabled={deleteAnnouncement.isPending} onClick={() => { if (window.confirm('Deseja remover este comunicado?')) deleteAnnouncement.mutate(item.id); }}><Trash2 size={16}/></button></article>)}
      </div>}
    </div> : section === 'reports' ? <div className="admin-overview-panel">
      <div className="admin-section-title"><div><span className="eyebrow">DADOS REAIS</span><h2>Relatórios de membros</h2></div><button type="button" className="admin-back-overview" onClick={() => setSection('overview')}>Visão geral</button></div>
      {members.isLoading || activityEvents.isLoading ? <p className="admin-state">Carregando dados...</p> : members.error || activityEvents.error ? <p className="account-error">Não foi possível carregar os relatórios.</p> : <>
        <div className="admin-metrics admin-report-metrics">
          <article className="admin-metric"><span><Users size={16}/></span><strong>{members.data?.length ?? 0}</strong><small>Total de membros</small></article>
          <article className="admin-metric"><span><ChartNoAxesCombined size={16}/></span><strong>{memberReport.thisMonth}</strong><small>Cadastros neste mês</small></article>
          <article className="admin-metric"><span><ClipboardList size={16}/></span><strong>{memberReport.recent}</strong><small>Últimos 30 dias</small></article>
        </div>
                <h3 className="admin-report-title">Participação nos últimos 30 dias</h3>
        {!activityEvents.data?.available && <p className="admin-honesty-note">O acompanhamento central de participação está preparado no código, mas ainda aguarda a atualização do esquema na base do Lovable Cloud. Até lá, estes indicadores aparecem zerados; os dados de cadastro acima continuam sendo consultados normalmente.</p>}
        <div className="admin-metrics admin-report-metrics">
          <article className="admin-metric"><span><BookOpenCheck size={16}/></span><strong>{activityEvents.data?.events.filter(e => e.event_type === 'dynamic_completed').length ?? 0}</strong><small>Dinâmicas concluídas</small></article>
          <article className="admin-metric"><span><ClipboardList size={16}/></span><strong>{activityEvents.data?.events.filter(e => e.event_type === 'quiz_completed').length ?? 0}</strong><small>Rodadas de quiz</small></article>
          <article className="admin-metric"><span><LibraryBig size={16}/></span><strong>{activityEvents.data?.events.filter(e => e.event_type === 'tip_read').length ?? 0}</strong><small>Dicas lidas</small></article>
          <article className="admin-metric"><span><LayoutDashboard size={16}/></span><strong>{activityEvents.data?.events.filter(e => e.event_type === 'daily_challenge_completed').length ?? 0}</strong><small>Desafios concluídos</small></article>
          <article className="admin-metric"><span><BookOpenCheck size={16}/></span><strong>{activityEvents.data?.events.filter(e => e.event_type === 'pao_nosso_read').length ?? 0}</strong><small>Meditações lidas</small></article>
        </div>
        <h3 className="admin-report-title">Participação por membro</h3>
        {!activityEvents.data?.available ? <p className="admin-state">A lista individual aparecerá após a atualização da base do Lovable Cloud.</p> : memberActivityRows.length ? <div className="admin-announcement-list">
          {memberActivityRows.map(member => <article className="admin-announcement-item" key={member.id}><div><strong>{member.name || member.email}</strong><p>{member.email} · {member.total} participações registradas</p><small>Dinâmicas: {member.dynamics} · Quiz: {member.quiz} · Dicas: {member.tips} · Desafios: {member.challenges} · Pão Nosso: {member.meditations}</small></div></article>)}
        </div> : <p className="admin-state">Ainda não há participações individuais registradas no período.</p>}
        <p className="admin-honesty-note">A lista mostra até 20 membros com registros, ordenados pela quantidade de participações nos últimos 30 dias. Ela não mede desempenho pessoal nem compara capacidade; serve apenas para acompanhar participação.</p>
        <h3 className="admin-report-title">Novos cadastros — últimos 6 meses</h3>
        <div className="admin-report-bars" role="img" aria-label="Quantidade de novos cadastros por mês">
          {memberReport.months.map(month => <div className="admin-report-bar-item" key={month.label}><strong>{month.count}</strong><span className="admin-report-bar-track"><i style={{ height: String(Math.max(5, month.count / memberReport.max * 100)) + '%' }} /></span><small>{month.label}</small></div>)}
        </div>
        <p className="admin-honesty-note">Os dados de participação contam registros enviados ao banco pelos membros autenticados nos últimos 30 dias. Registros antigos salvos apenas no aparelho não são recuperados retroativamente.</p>
      </>}
    </div> : section === 'security' ? <div className="admin-overview-panel">
      <div className="admin-section-title"><div><span className="eyebrow">PROTEÇÃO E RASTREABILIDADE</span><h2>Segurança e histórico</h2></div><button type="button" className="admin-back-overview" onClick={() => setSection('overview')}>Visão geral</button></div>
      <p className="account-muted">Registro automático de quem alterou conteúdos, comunicados e perguntas. O histórico é visível somente para administradores e não pode ser editado pelos membros.</p>
      {adminLogs.isLoading ? <p className="admin-state">Carregando histórico...</p> : adminLogs.error ? <p className="admin-honesty-note">O histórico está preparado no código, mas a tabela de auditoria ainda aguarda a atualização do esquema na base do Lovable Cloud. Nenhuma alteração será inventada.</p> : !adminLogs.data?.length ? <p className="admin-state">Nenhuma alteração administrativa registrada ainda. As próximas alterações serão anotadas automaticamente.</p> : <div className="admin-announcement-list">
        {adminLogs.data.map(log => {
          const actor = members.data?.find(member => member.id === log.actor_id);
          const actionLabel = log.action === 'insert' ? 'Criou' : log.action === 'update' ? 'Editou' : 'Removeu';
          const entityLabel = log.entity_type === 'announcements' ? 'comunicado' : log.entity_type === 'admin_quiz_questions' ? 'pergunta do Quiz' : log.entity_type === 'faith_tip_overrides' ? '50 Dicas' : log.entity_type === 'daily_challenge_overrides' ? 'Desafio do Dia' : log.entity_type === 'activity_overrides' ? 'dinâmica ou brincadeira' : log.entity_type === 'material_access' ? 'permissões de acesso de ' + (members.data?.find(member => member.id === log.entity_id)?.name || 'um membro') : 'conteúdo';
          return <article className="admin-announcement-item" key={log.id}><div><strong>{actionLabel} {entityLabel}: {log.label}</strong><p>{actor?.name || actor?.email || 'Administrador'} · {new Date(log.created_at).toLocaleString('pt-BR')}</p><small>{'Registro #' + log.id + ' · ID: ' + log.entity_id}</small></div></article>;
        })}
      </div>}
      <p className="admin-honesty-note">O histórico registra alterações feitas após a instalação da atualização 0008. Ele não recupera ações antigas que ainda não eram auditadas.</p>
    </div> : section === 'overview' ? <div className="admin-overview-panel">
      <div className="admin-section-title"><div><span className="eyebrow">RESUMO</span><h2>Visão geral</h2></div></div>
      <div className="admin-overview-row"><span><Users size={17}/></span><div><strong>Gerenciamento de membros</strong><small>Consulte contas e configure quais dinâmicas cada pessoa pode acessar.</small></div><button type="button" onClick={() => setSection('members')}>Abrir</button></div>
      <div className="admin-overview-row"><span><ClipboardList size={17}/></span><div><strong>Catálogo de atividades</strong><small>{activities.length} dinâmicas organizadas em {categories.length} categorias.</small></div></div>
      <div className="admin-overview-row"><span><Sparkles size={17}/></span><div><strong>Assistente de reunião</strong><small>Libere ou bloqueie o botão de acesso para os membros.</small></div><button type="button" onClick={() => { setSection('meeting-assistant'); setNotice(''); }}>Configurar</button></div>
      <p className="admin-honesty-note">Os números de membros e atividades são consultados do aplicativo. A participação detalhada depende dos registros enviados pelos membros; o histórico administrativo fica na área Segurança.</p>
    </div> : <div className="admin-members-panel">
      <div className="admin-section-title"><div><span className="eyebrow">CONTAS E PERMISSÕES</span><h2>Gerenciar membros</h2></div><button type="button" className="admin-back-overview" onClick={() => setSection('overview')}>Visão geral</button></div>
      <p className="account-muted">Escolha um membro e marque as dinâmicas que ele poderá abrir. As alterações substituem as liberações anteriores.</p>
      {members.isLoading ? <p className="admin-state">Carregando membros...</p> : members.error ? <p className="account-error">Não foi possível carregar os membros.</p> : !members.data?.length ? <p className="admin-state">Ainda não há membros cadastrados.</p> : <>
        <div className="admin-member-tools"><label className="admin-label" htmlFor="member-search">Buscar membro</label><input id="member-search" className="admin-select" type="search" placeholder="Nome ou e-mail" value={memberSearch} onChange={e => setMemberSearch(e.target.value)}/><button type="button" className="admin-back-overview" onClick={exportMembers}>Exportar lista CSV</button></div>
        <label className="admin-label" htmlFor="member-select">Membro ({filteredMembers.length} de {members.data.length})</label>
        {filteredMembers.length ? <select id="member-select" value={filteredMembers.some(m => m.id === memberId) ? memberId : ''} onChange={e => { setMemberId(e.target.value); setNotice(''); }} className="admin-select">
          {!filteredMembers.some(m => m.id === memberId) && <option value="">Selecione um membro</option>}
          {filteredMembers.map(m => <option key={m.id} value={m.id}>{m.name || 'Sem nome'} — {m.email}</option>)}
        </select> : <p className="admin-state">Nenhum membro encontrado para essa busca.</p>}
        {memberId && filteredMembers.some(m => m.id === memberId) ? <>
        <div className="admin-selection-head"><div><strong>Dinâmicas liberadas</strong><span>{selected.length} de {activities.length} selecionadas</span></div><button type="button" className="text-action" onClick={() => setSelected([])}>Limpar tudo</button></div>
        <label className="admin-label" htmlFor="category-select">Categoria</label>
        <select id="category-select" value={categoryId} onChange={e => setCategoryId(e.target.value)} className="admin-select">
          {categories.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>)}
        </select>
        <label className="admin-category-toggle"><input type="checkbox" checked={categorySelected} onChange={toggleCategory}/> <span><strong>Selecionar toda esta categoria</strong><small>{currentCategory.length} dinâmicas</small></span></label>
        <div className="admin-activity-list">
          {currentCategory.map(a => <label className="admin-activity" key={a.id}><input type="checkbox" checked={selected.includes(a.id)} onChange={() => toggleActivity(a.id)}/><span>{a.title}</span></label>)}
        </div>
        <button className="primary-button admin-save" disabled={save.isPending || grants.isLoading || !memberId} onClick={() => { setNotice(''); save.mutate(); }}><Save size={17}/>{save.isPending ? 'Salvando...' : 'Salvar liberações'}</button>
        {notice && <p className={save.isError ? 'account-error' : 'account-success'} role="status">{notice}</p>}

        </> : <p className="admin-state">Selecione um membro para visualizar e alterar as permissões.</p>}
      </>}
    </div>}
  </section>;
}
