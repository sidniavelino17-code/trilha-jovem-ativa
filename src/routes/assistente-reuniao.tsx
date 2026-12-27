import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, LockKeyhole, Sparkles } from 'lucide-react';
import { MeetingBuilder } from '@/components/app/meeting-builder';
import { packs } from '@/components/app/activity-materials-assistant';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from '@/lib/account';
import { metadata } from '@/lib/catalog';

export const Route = createFileRoute('/assistente-reuniao')({
  head: () => metadata('Assistente de reunião', 'Monte um roteiro organizado para seu próximo encontro.'),
  component: MeetingAssistantPage,
});

function MeetingAssistantPage() {
  const { user, ready, admin, coordinator, checkingCoordinator } = useAccount();
  const leader = admin || coordinator;
  const release = useQuery({
    queryKey: ['feature-flag', 'meeting-assistant'],
    enabled: !!user && !leader,
    queryFn: async () => {
      const { data, error } = await supabase.from('app_feature_flags').select('enabled').eq('key', 'meeting_assistant').maybeSingle();
      if (error) throw error;
      return data?.enabled === true;
    },
  });

  if (!ready || (!!user && !leader && (checkingCoordinator || release.isLoading))) return <div className="admin-state">Verificando acesso ao assistente...</div>;
  if (!user) return <div className="admin-state"><LockKeyhole size={28}/><h1>Entre para continuar</h1><p>O assistente de reunião está disponível para membros conectados quando o ADM liberar o acesso.</p><Link to="/conta" className="primary-button">Entrar ou cadastrar</Link></div>;
  if (!leader && (release.error || release.data !== true)) return <div className="admin-state"><LockKeyhole size={28}/><h1>Assistente ainda não liberado</h1><p>O administrador ainda não liberou este recurso ou a configuração precisa ser atualizada.</p><Link to="/brincadeiras" className="secondary-button">Voltar às brincadeiras</Link></div>;

  return <div className="space-y-4">
    <Link to="/brincadeiras" className="back-link"><ArrowLeft size={15}/> Voltar às brincadeiras</Link>
    <div className="page-heading home-heading">
      <span className="eyebrow inline-flex items-center gap-2"><Sparkles size={13}/> FERRAMENTA DE PLANEJAMENTO</span>
      <h1>Assistente de reunião</h1>
      <p>Organize o encontro por tema, duração, tamanho do grupo e objetivo. Revise cada etapa antes de usar o roteiro.</p>
    </div>
    <MeetingBuilder packs={packs} currentActivity={{ title: '', summary: '', objective: '', materials: '' }}/>
  </div>;
}
