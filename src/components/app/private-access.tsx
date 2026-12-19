import { useEffect, useState, type FormEvent } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  getDocs,
  query,
  updateDoc,
  where,
  doc,
} from "firebase/firestore";
import { LockKeyhole, LogIn, LogOut, ShieldCheck, UserPlus } from "lucide-react";
import { auth, db, googleProvider } from "@/lib/firebase";
import { useAppAuth } from "@/lib/auth";

type PrivateActivity = {
  id: string;
  title?: string;
  summary?: string;
  objective?: string;
  people?: string;
  duration?: string;
  materials?: string;
  steps?: string[];
};

function getAuthErrorMessage(error: unknown) {
  const code = typeof error === "object" && error !== null && "code" in error
    ? String((error as { code?: unknown }).code ?? "")
    : "";

  const messages: Record<string, string> = {
    "auth/operation-not-allowed": "Esse método de acesso ainda não foi ativado no Firebase Authentication.",
    "auth/unauthorized-domain": "Este endereço do aplicativo ainda não foi autorizado no Firebase. Adicione o domínio em Authentication → Configurações → Domínios autorizados.",
    "auth/email-already-in-use": "Esse e-mail já possui cadastro. Tente entrar em vez de criar uma nova conta.",
    "auth/invalid-email": "Digite um endereço de e-mail válido.",
    "auth/weak-password": "A senha precisa ter pelo menos 6 caracteres.",
    "auth/invalid-credential": "E-mail ou senha incorretos. Confira os dados e tente novamente.",
    "auth/user-disabled": "Esta conta foi desativada. Peça ajuda ao administrador.",
    "auth/popup-closed-by-user": "A janela de acesso do Google foi fechada antes da conclusão.",
    "auth/popup-blocked": "O navegador bloqueou a janela do Google. Permita pop-ups e tente novamente.",
    "auth/cancelled-popup-request": "Já existe uma janela de acesso aberta. Conclua ou feche essa janela e tente novamente.",
    "auth/network-request-failed": "Falha de conexão. Verifique a internet e tente novamente.",
    "auth/too-many-requests": "Muitas tentativas em pouco tempo. Aguarde um pouco e tente novamente.",
  };

  return messages[code] ?? "Não foi possível concluir o acesso. Confira as configurações do Firebase e tente novamente.";
}

export function PrivateAccess() {
  const { user, profile, loading, firebaseReady, authError } = useAppAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [grantEmail, setGrantEmail] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newSteps, setNewSteps] = useState("");
  const [activities, setActivities] = useState<PrivateActivity[]>([]);
  const [members, setMembers] = useState<Array<{ uid: string; email: string; privateAccess: boolean }>>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function runAuth(action: "login" | "register" | "google") {
    if (!auth) return;
    setBusy(true);
    setMessage("");
    try {
      if (action === "google") {
        await signInWithPopup(auth, googleProvider);
      } else if (action === "login") {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (error) {
      console.error("Falha na autenticação Firebase.", error);
      setMessage(getAuthErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function loadPrivateActivities() {
    if (!db || !(profile?.privateAccess || profile?.role === "admin")) return;
    setBusy(true);
    setMessage("");
    try {
      const snapshot = await getDocs(collection(db, "privateActivities"));
      setActivities(snapshot.docs.map((item) => ({ id: item.id, ...item.data() }) as PrivateActivity));
      if (snapshot.empty) setMessage("O acesso está liberado, mas ainda não há dinâmicas privadas cadastradas.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Não foi possível carregar o conteúdo privado.");
    } finally {
      setBusy(false);
    }
  }

  async function createPrivateActivity(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db || profile?.role !== "admin" || !newTitle.trim()) return;
    setBusy(true);
    setMessage("");
    try {
      await addDoc(collection(db, "privateActivities"), {
        title: newTitle.trim(),
        summary: newSummary.trim(),
        steps: newSteps.split("\n").map((step) => step.trim()).filter(Boolean),
        createdAt: new Date().toISOString(),
      });
      setNewTitle("");
      setNewSummary("");
      setNewSteps("");
      setMessage("Dinâmica privada cadastrada.");
      await loadPrivateActivities();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Não foi possível cadastrar a dinâmica.");
    } finally {
      setBusy(false);
    }
  }

  async function deletePrivateActivity(id: string) {
    if (!db || profile?.role !== "admin") return;
    setBusy(true);
    setMessage("");
    try {
      await deleteDoc(doc(db, "privateActivities", id));
      setActivities((current) => current.filter((item) => item.id !== id));
      setMessage("Dinâmica privada removida.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Não foi possível remover a dinâmica.");
    } finally {
      setBusy(false);
    }
  }

  async function loadMembers() {
    if (!db || profile?.role !== "admin") return;
    setBusy(true);
    setMessage("");
    try {
      const snapshot = await getDocs(collection(db, "users"));
      setMembers(snapshot.docs.map((item) => ({
        uid: item.id,
        email: String(item.data().email ?? ""),
        privateAccess: item.data().privateAccess === true,
      })));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Não foi possível carregar os usuários.");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (profile?.privateAccess || profile?.role === "admin") {
      void loadPrivateActivities();
    }
  }, [profile?.privateAccess, profile?.role]);

  async function grantAccess(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db || !grantEmail.trim()) return;
    setBusy(true);
    setMessage("");
    try {
      const usersQuery = query(
        collection(db, "users"),
        where("email", "==", grantEmail.trim()),
      );
      const matches = await getDocs(usersQuery);
      if (matches.empty) {
        setMessage("Esse e-mail ainda não possui cadastro no aplicativo.");
        return;
      }
      await Promise.all(matches.docs.map((item) =>
        updateDoc(doc(db, "users", item.id), { privateAccess: true }),
      ));
      setMessage("Acesso privado liberado para o usuário.");
      setGrantEmail("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Não foi possível liberar o acesso.");
    } finally {
      setBusy(false);
    }
  }

  async function revokeAccess(uid: string) {
    if (!db) return;
    setBusy(true);
    setMessage("");
    try {
      await updateDoc(doc(db, "users", uid), { privateAccess: false });
      setMessage("Acesso privado revogado.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Não foi possível revogar o acesso.");
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <p role="status">Verificando acesso...</p>;

  if (!firebaseReady) {
    return <section className="progress-panel"><LockKeyhole /><h2>Área privada</h2><p>A conexão com o Firebase não está disponível neste momento. Confira se o projeto Firebase está ativo e se Authentication e Firestore foram habilitados.</p></section>;
  }

  if (!user) {
    return <section className="progress-panel private-panel">
      <LockKeyhole size={30} />
      <h2>Acesso à área privada</h2>
      <p>Entre com sua conta ou crie um cadastro para solicitar autorização.</p>
      <form className="private-form" onSubmit={(event) => { event.preventDefault(); void runAuth("login"); }}>
        <label htmlFor="private-email">E-mail</label>
        <input id="private-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <label htmlFor="private-password">Senha</label>
        <input id="private-password" type="password" autoComplete="current-password" minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} required />
        <button className="primary-button" type="submit" disabled={busy}><LogIn size={17} /> Entrar</button>
        <button className="secondary-button" type="button" disabled={busy} onClick={() => void runAuth("register")}><UserPlus size={17} /> Criar cadastro</button>
        <button className="secondary-button" type="button" disabled={busy} onClick={() => void runAuth("google")}>Continuar com Google</button>
      </form>
      {message && <p role="status">{message}</p>}
    </section>;
  }

  return <div className="private-content">
    <div className="progress-panel">
      <ShieldCheck size={28} />
      <h2>Área privada</h2>
      <p>Conta: {user.email}</p>
      {authError && <p role="alert">{authError}</p>}
      {!profile && !authError && <p>Carregando as permissões da sua conta...</p>}
      {profile?.privateAccess || profile?.role === "admin"
        ? <p>Seu acesso está autorizado.</p>
        : <p>Seu cadastro foi criado. O ADM precisa liberar seu acesso.</p>}
      <button className="secondary-button" type="button" disabled={busy} onClick={() => auth && void signOut(auth)}><LogOut size={17} /> Sair</button>
    </div>

    {(profile?.privateAccess || profile?.role === "admin") && <>
      <div className="section-heading"><h2>DINÂMICAS EXCLUSIVAS</h2><button className="secondary-button" type="button" disabled={busy} onClick={() => void loadPrivateActivities()}>Atualizar</button></div>
      {activities.map((activity) => <article className="activity-card" key={activity.id}>
        <h3>{activity.title ?? "Dinâmica privada"}</h3>
        {activity.summary && <p>{activity.summary}</p>}
        {activity.objective && <p><strong>Objetivo:</strong> {activity.objective}</p>}
        {activity.people && <p><strong>Participantes:</strong> {activity.people}</p>}
        {activity.duration && <p><strong>Duração:</strong> {activity.duration}</p>}
        {activity.materials && <p><strong>Materiais:</strong> {activity.materials}</p>}
        {activity.steps?.length ? <ol>{activity.steps.map((step, index) => <li key={index}>{step}</li>)}</ol> : null}
      </article>)}
    </>}

    {profile?.role === "admin" && <>
      <section className="progress-panel">
        <h2>Cadastrar dinâmica exclusiva</h2>
        <p>Este conteúdo ficará separado das 488 atividades do acervo público.</p>
        <form className="private-form" onSubmit={(event) => void createPrivateActivity(event)}>
          <label htmlFor="private-title">Título</label>
          <input id="private-title" value={newTitle} onChange={(event) => setNewTitle(event.target.value)} required maxLength={120} />
          <label htmlFor="private-summary">Descrição</label>
          <textarea id="private-summary" value={newSummary} onChange={(event) => setNewSummary(event.target.value)} rows={3} maxLength={1000} />
          <label htmlFor="private-steps">Passos (um por linha)</label>
          <textarea id="private-steps" value={newSteps} onChange={(event) => setNewSteps(event.target.value)} rows={5} maxLength={6000} />
          <button className="primary-button" type="submit" disabled={busy || !newTitle.trim()}>Salvar dinâmica exclusiva</button>
        </form>
      </section>
      <section className="progress-panel">
        <h2>Gerenciar permissões</h2>
      <p>Informe o e-mail de uma pessoa já cadastrada para liberar a categoria privada.</p>
      <form className="private-form" onSubmit={(event) => void grantAccess(event)}>
        <label htmlFor="grant-email">E-mail do usuário</label>
        <input id="grant-email" type="email" value={grantEmail} onChange={(event) => setGrantEmail(event.target.value)} required />
        <button className="primary-button" type="submit" disabled={busy}>Liberar acesso</button>
      </form>
      <button className="secondary-button" type="button" disabled={busy} onClick={() => void loadMembers()}>Carregar usuários</button>
      {members.map((member) => <div className="private-member" key={member.uid}><span>{member.email || "E-mail não informado"}</span><strong>{member.privateAccess ? "Liberado" : "Bloqueado"}</strong><button className="secondary-button" type="button" disabled={busy || !member.privateAccess} onClick={() => void revokeAccess(member.uid)}>Revogar</button></div>)}
      </section>
    </>}
    {message && <p role="status">{message}</p>}
  </div>;
}
