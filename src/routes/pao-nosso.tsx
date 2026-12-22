import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, BookOpen, CalendarDays, CheckCircle2, Copy, LockKeyhole, Sparkles } from "lucide-react";
import { metadata } from "@/lib/catalog";
import { getTodayPaoNosso } from "@/lib/pao-nosso.server";
import { recordMemberActivity } from "@/lib/member-activity";

const STORAGE_KEY = "fju:pao-nosso:completed:v1";
const WEEKDAYS = ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"];

export const Route = createFileRoute("/pao-nosso")({
  head: () => metadata("Pão Nosso", "365 dias com a Palavra. Uma meditação por dia."),
  component: PaoNossoPage,
});

function localDateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function PaoNossoPage() {
  const [meditation, setMeditation] = useState<Awaited<ReturnType<typeof getTodayPaoNosso>> | null>(null);
  const [today, setToday] = useState<Date | null>(null);
  const [completed, setCompleted] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    const current = new Date();
    setToday(current);
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      setCompleted(Array.isArray(saved) && saved.includes(localDateKey(current)));
    } catch {
      setCompleted(false);
    }
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Sao_Paulo";
    getTodayPaoNosso({ data: { timeZone } }).then(setMeditation).catch(() => setMeditation(null));
  }, []);

  const calendarCells = useMemo(() => {
    if (!today) return [];
    const first = new Date(today.getFullYear(), today.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    const count = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    return [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  }, [today]);

  function markCompleted() {
    if (!today) return;
    const next = !completed;
    setCompleted(next);
    if (next) void recordMemberActivity("pao_nosso_read", localDateKey(today));
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      const days = Array.isArray(saved) ? saved.filter((item): item is string => typeof item === "string") : [];
      const key = localDateKey(today);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next ? [...new Set([...days, key])] : days.filter((item) => item !== key)));
    } catch {
      // Mantém a alteração na tela mesmo se o armazenamento local estiver indisponível.
    }
  }

  async function copyMeditation() {
    if (!meditation) return;
    const text = [
      `FJU — 365 Dias com a Palavra`,
      meditation.title,
      meditation.scripture,
      meditation.message,
      meditation.reflection,
    ].filter(Boolean).join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return <>
    <Link to="/inicio" className="back-link"><ArrowLeft size={15} /> Voltar ao início</Link>
    <section className="pao-heading">
      <span className="pao-heading-icon"><BookOpen size={23} /></span>
      <span className="eyebrow">SUA PAUSA DIÁRIA COM DEUS</span>
      <h1>365 Dias com a Palavra</h1>
      <p>Uma meditação por dia. Um momento para alimentar a fé.</p>
      <details className="simple-help-panel"><summary>Como usar este espaço diário?</summary><p>Escolha a data no calendário para acessar a meditação correspondente. Leia a passagem bíblica indicada, reserve um momento para refletir e avance um dia de cada vez. Use as opções disponíveis na página para acompanhar sua leitura.</p></details>
    </section>

    <section className="pao-calendar-card" aria-label="Calendário de meditações">
      <div className="pao-calendar-top">
        <span><CalendarDays size={17} /> CALENDÁRIO</span>
        {today && <strong>{today.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}</strong>}
      </div>
      <div className="pao-calendar-grid pao-weekdays">{WEEKDAYS.map(day => <span key={day}>{day}</span>)}</div>
      <div className="pao-calendar-grid">
        {calendarCells.map((day, index) => day === null
          ? <span className="pao-calendar-empty" key={`empty-${index}`} />
          : <button type="button" key={day} disabled={day !== today?.getDate()} aria-current={day === today?.getDate() ? "date" : undefined} className={day === today?.getDate() ? "pao-calendar-today" : "pao-calendar-locked"} title={day === today?.getDate() ? "Meditação disponível hoje" : "Disponível somente nesta data"}>{day === today?.getDate() ? day : <><span>{day}</span><LockKeyhole size={10} /></>}</button>
        )}
      </div>
      <p className="pao-calendar-note"><LockKeyhole size={13} /> Somente a meditação da data de hoje fica disponível. Os outros dias permanecem bloqueados.</p>
    </section>

    {!meditation && <section className="pao-loading" role="status"><Sparkles size={18} /> Preparando a meditação de hoje...</section>}
    {meditation && <>
      <article className="pao-meditation-card">
        <div className="pao-day-label">DIA {meditation.day} · {today?.toLocaleDateString("pt-BR", { day: "2-digit", month: "long" })}</div>
        <h2>{meditation.title}</h2>
        <div className="pao-scripture"><BookOpen size={16} /><p>{meditation.scripture}</p></div>
        <div className="pao-message">{meditation.message}</div>
        {meditation.reflection && <div className="pao-reflection"><span>PARA LEVAR COM VOCÊ</span><p>{meditation.reflection}</p></div>}
        <button type="button" className="primary-button pao-copy-button" onClick={copyMeditation}><Copy size={17} /> Copiar mensagem e reflexão</button>
        {copyState === "copied" && <p className="pao-feedback" role="status">Mensagem copiada. Agora você pode colar onde desejar.</p>}
        {copyState === "error" && <p className="pao-feedback pao-feedback-error" role="status">Não foi possível copiar automaticamente neste navegador. Tente novamente.</p>}
      </article>
      <button type="button" className={`primary-button pao-complete-button ${completed ? "is-complete" : ""}`} onClick={markCompleted}><CheckCircle2 size={18} /> {completed ? "Meditação de hoje concluída" : "Marcar como lida"}</button>
      <p className="pao-progress-note">Sua leitura de hoje fica registrada somente neste aparelho e navegador.</p>
    </>}
  </>;
}
