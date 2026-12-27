import { createFileRoute, Link } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { ArrowLeft, Mail, LogOut, ShieldCheck } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from '@/lib/account';
import { metadata } from '@/lib/catalog';

export const Route = createFileRoute('/conta')({ head: () => metadata('Minha conta', 'Acesse sua conta da Trilha Jovem Ativa.'), component: AccountPage });

function AccountPage() {
  const { user, ready, admin, coordinator } = useAccount();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState('');
  async function requestAccess(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage('');
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: { data: { name: name.trim() } },
    });
    if (error) setMessage('Não foi possível enviar o link agora. Confira o e-mail e tente novamente.');
    else { setSent(true); setMessage('Enviamos um link de acesso para seu e-mail. Abra a mensagem no mesmo aparelho para entrar.'); }
    setBusy(false);
  }
  async function logout() { setBusy(true); const { error } = await supabase.auth.signOut(); setBusy(false); setMessage(error ? 'Não foi possível sair. Tente novamente.' : 'Você saiu da sua conta.'); }
  return <section className="account-page">
    <Link to="/inicio" className="back-link"><ArrowLeft size={15} /> Voltar ao início</Link>
    <div className="account-icon"><Mail size={27} /></div>
    <span className="eyebrow">TRILHA JOVEM ATIVA</span>
    <h1>Minha conta</h1>
    {!ready ? <p className="account-muted">Verificando seu acesso...</p> : user ? <>
      <div className="account-card">
        <strong>{user.user_metadata?.name || user.email}</strong>
        <span>{user.email}</span>
        {coordinator && !admin && <Link to="/coordenador" className="account-role">Coordenador</Link>}
        {admin && <span className="account-role"><ShieldCheck size={15}/> Administrador</span>}
      </div>
      <p className="account-muted">Sua conta está conectada. As dinâmicas disponíveis dependem das liberações feitas pelo ADM.</p>
      <Link to="/inicio" className="primary-button">Acessar o aplicativo</Link>
      {admin && <Link to="/admin" className="secondary-button">Abrir painel do ADM</Link>}
      <button className="secondary-button account-logout" disabled={busy} onClick={logout}><LogOut size={16}/> Sair da conta</button>
    </> : <>
      <p className="account-muted">Entre com seu nome e e-mail. Você receberá um link seguro para acessar, sem precisar criar senha.</p>
      <form className="account-form" onSubmit={requestAccess}>
        <label htmlFor="account-name">Seu nome</label>
        <input id="account-name" autoComplete="name" maxLength={100} required value={name} onChange={e => setName(e.target.value)} placeholder="Como podemos chamar você?" />
        <label htmlFor="account-email">Seu e-mail</label>
        <input id="account-email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="voce@exemplo.com" />
        <button className="primary-button" type="submit" disabled={busy || sent}>{busy ? 'Enviando...' : sent ? 'Link enviado' : 'Enviar link de acesso'}</button>
      </form>
      {sent && <p className="account-success" role="status">{message}</p>}
      {!sent && message && <p className="account-error" role="alert">{message}</p>}
    </>}
    <p className="account-footnote">O acesso é individual. Não compartilhe o link recebido por e-mail.</p>
  </section>;
}
